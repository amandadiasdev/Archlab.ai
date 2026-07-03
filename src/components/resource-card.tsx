type ResourceCardProps = {
  type: string;
  title: string;
  description?: string;
  duration: string;
  progress?: string;
  relatedGap: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function ResourceCard({
  type,
  title,
  description,
  duration,
  progress,
  relatedGap,
  imageSrc,
  imageAlt = "",
}: ResourceCardProps): JSX.Element {
  return (
    <article className="overflow-hidden rounded-2xl border bg-surface">
      {imageSrc ? <img alt={imageAlt} className="h-28 w-full object-cover" src={imageSrc} /> : <div className="h-28 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--accent-soft)),transparent_32%),linear-gradient(135deg,hsl(var(--surface-raised)),hsl(var(--surface-inset)))]" />}
      <div className="p-5">
        <div className="flex items-center justify-between gap-3 text-xs font-medium uppercase text-text-muted">
          <span>{type}</span>
          <span>{duration}</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-text">{title}</h3>
        {description ? <p className="mt-2 text-sm leading-6 text-text-soft">{description}</p> : null}
        <p className="mt-2 text-sm text-text-soft">{relatedGap}</p>
        {progress ? (
          <div className="mt-4">
            <div className="h-2 rounded-full bg-bg-soft">
              <div className="h-2 rounded-full bg-accent" style={{ width: progress }} />
            </div>
            <p className="mt-2 text-xs text-text-faint">{progress}</p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
