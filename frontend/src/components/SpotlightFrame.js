const corners = [
  '-top-2 -left-2',
  '-top-2 -right-2',
  '-bottom-2 -left-2',
  '-bottom-2 -right-2',
];

export default function SpotlightFrame({
  src,
  alt,
  caption,
  meta,
  className = '',
  imgClassName = 'aspect-[4/3]',
  eager = false,
}) {
  return (
    <figure className={`group relative border border-slate-200 bg-white ${className}`} data-testid="spotlight-frame">
      {corners.map((c) => (
        <span key={c} aria-hidden="true" className={`pointer-events-none absolute ${c} font-mono text-sm leading-none text-brand-mid`}>
          +
        </span>
      ))}
      <div className="relative overflow-hidden">
        <img
          src={src}
          alt={alt}
          width={1600}
          height={1200}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
      </div>
      {(caption || meta) && (
        <figcaption className="flex items-center justify-between gap-4 border-t border-slate-200 px-4 py-3">
          <span className="chip text-slate-600">{caption}</span>
          {meta && <span className="chip text-brand-primary">{meta}</span>}
        </figcaption>
      )}
    </figure>
  );
}
