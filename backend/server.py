import asyncio
import os
import re
import time
import uuid
import logging
from contextlib import suppress
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional
from urllib.parse import quote

from bson import ObjectId
from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, HTTPException, Request
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, Field
from pymongo import ASCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

import httpx

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

INDEXES: dict[str, list[IndexModel]] = {
    "enquiries": [
        IndexModel([("created_at", ASCENDING)], name="created_at_asc"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s): %s", collection, exc)


# ---------- Models (ObjectId-safe: ids are stored and returned as strings) ----------


class BaseDocument(BaseModel):
    model_config = ConfigDict(extra="ignore", populate_by_name=True)
    id: str = Field(default_factory=lambda: str(ObjectId()), alias="_id")

    def to_mongo(self) -> dict:
        return self.model_dump(by_alias=True)

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls.model_validate(doc)


class Enquiry(BaseDocument):
    name: str
    phone: str
    email: str = ""
    facility_type: str = "unspecified"
    bill_or_load: str = ""
    message: str = ""
    consent: bool = False
    source: str = "website"
    enquiry_ref: str = Field(default_factory=lambda: "NGE-" + uuid.uuid4().hex[:8].upper())
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class EnquiryCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    phone: str = Field(min_length=1, max_length=24)
    email: Optional[str] = Field(default=None, max_length=160)
    facility_type: Optional[str] = Field(default=None, max_length=32)
    bill_or_load: Optional[str] = Field(default=None, max_length=200)
    message: Optional[str] = Field(default=None, max_length=3000)
    consent: bool = False
    company_website: Optional[str] = Field(default=None, max_length=200)  # honeypot


# ---------- Validation ----------

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
ALLOWED_FACILITY = {"commercial", "industrial", "residential"}


def validate_enquiry(data: EnquiryCreate) -> dict[str, str]:
    errors: dict[str, str] = {}
    name = data.name.strip()
    if len(name) < 2 or len(name) > 100:
        errors["name"] = "Please enter your full name."
    digits = re.sub(r"\D", "", data.phone)
    if not (8 <= len(digits) <= 13):
        errors["phone"] = "Please enter a valid phone number."
    if data.email and not EMAIL_RE.match(data.email.strip()):
        errors["email"] = "Please enter a valid email address."
    if data.facility_type and data.facility_type not in ALLOWED_FACILITY:
        errors["facility_type"] = "Please choose a valid facility type."
    if not data.consent:
        errors["consent"] = "Consent is required so we are allowed to contact you."
    return errors


# ---------- Simple in-memory rate limiting (per IP) ----------

RATE_LIMIT = 5
RATE_WINDOW = 600  # seconds
_rate: dict[str, list[float]] = {}


def rate_limited(ip: str) -> bool:
    now = time.time()
    bucket = [t for t in _rate.get(ip, []) if now - t < RATE_WINDOW]
    if len(bucket) >= RATE_LIMIT:
        _rate[ip] = bucket
        return True
    bucket.append(now)
    _rate[ip] = bucket
    if len(_rate) > 5000:
        _rate.clear()
    return False


# ---------- Google Sheets sync (via the owner's connected Google account) ----------
# Active only when GOOGLESHEETS_CONNECTION_ID and GOOGLE_SHEETS_ID are configured.

CONNECTORS_BASE = (os.environ.get("INTEGRATION_PROXY_URL") or "").strip() or "https://integrations.emergentagent.com"
_tokens: dict[str, tuple[str, float]] = {}


class ConnectorError(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def _expiry(expires_at: Optional[str]) -> float:
    try:
        return datetime.fromisoformat(expires_at.replace("Z", "+00:00")).timestamp()
    except (AttributeError, ValueError):
        return time.time() + 300


async def provider_token(connection_id: str, fresh: bool = False) -> str:
    token, expires = _tokens.get(connection_id, ("", 0.0))
    if token and not fresh and time.time() < expires - 60:
        return token
    key = os.environ.get("EMERGENT_LLM_KEY", "")
    async with httpx.AsyncClient(timeout=15) as hclient:
        r = await hclient.post(
            CONNECTORS_BASE.rstrip("/") + "/connectors/v2/access-token",
            headers={"Authorization": f"Bearer {key}"},
            json={"connection_id": connection_id},
        )
    body = r.json()
    if r.status_code != 200:
        raise ConnectorError(body.get("code", "provider_error"), body.get("message", r.text))
    _tokens[connection_id] = (body["access_token"], _expiry(body.get("expires_at")))
    return body["access_token"]


async def append_enquiry_to_sheets(enq: Enquiry) -> None:
    conn = (os.environ.get("GOOGLESHEETS_CONNECTION_ID") or "").strip()
    sheet_id = (os.environ.get("GOOGLE_SHEETS_ID") or "").strip()
    tab = (os.environ.get("GOOGLE_SHEETS_TAB") or "Sheet1").strip()
    if not (conn and sheet_id):
        return
    row = [[
        enq.created_at, enq.enquiry_ref, enq.name, enq.phone, enq.email,
        enq.facility_type, enq.bill_or_load, enq.message, enq.source,
    ]]
    rng = quote(f"'{tab}'!A1", safe="")
    url = f"https://sheets.googleapis.com/v4/spreadsheets/{sheet_id}/values/{rng}:append?valueInputOption=USER_ENTERED"
    try:
        token = await provider_token(conn)
        async with httpx.AsyncClient(timeout=30) as hclient:
            r = await hclient.post(url, headers={"Authorization": f"Bearer {token}"}, json={"values": row})
        if r.status_code in (200, 201):
            logger.info("sheets.append ok (ref=%s)", enq.enquiry_ref)
        else:
            logger.error("sheets.append failed (%s): %s", r.status_code, r.text[:300])
    except Exception as exc:
        logger.error("sheets.append error (ref=%s): %s", enq.enquiry_ref, exc)


# ---------- App ----------

app = FastAPI()
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"service": "NextGen Energy Labs API", "status": "ok"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "NextGen Energy Labs API"}


@api_router.post("/enquiries")
async def create_enquiry(input: EnquiryCreate, request: Request):
    # Honeypot: bots that fill the hidden field get a silent fake success.
    if (input.company_website or "").strip():
        return {"status": "success", "message": "Thank you. Your enquiry has been received.", "enquiry_id": "NGE-" + uuid.uuid4().hex[:8].upper()}

    ip = request.client.host if request.client else "unknown"
    if rate_limited(ip):
        raise HTTPException(status_code=429, detail="Too many enquiries from this connection. Please try again later.")

    errors = validate_enquiry(input)
    if errors:
        raise HTTPException(status_code=422, detail=errors)

    enq = Enquiry(
        name=input.name.strip(),
        phone=input.phone.strip(),
        email=(input.email or "").strip(),
        facility_type=input.facility_type or "unspecified",
        bill_or_load=(input.bill_or_load or "").strip(),
        message=(input.message or "").strip(),
        consent=True,
    )
    await db.enquiries.insert_one(enq.to_mongo())
    await append_enquiry_to_sheets(enq)
    return {
        "status": "success",
        "message": "Thank you. Your enquiry has been received and our team will reach out shortly.",
        "enquiry_id": enq.enquiry_ref,
    }


app.include_router(api_router)

cors_origins = [
    origin.strip()
    for origin in os.environ.get('CORS_ORIGINS', '').split(',')
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_credentials=False,
    allow_origins=cors_origins or ["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    task = getattr(app.state, "index_task", None)
    if task:
        task.cancel()
        with suppress(asyncio.CancelledError):
            await task
    client.close()
