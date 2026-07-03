type TimelineEventProps = {
  title: string;
  description: string;
  time: string;
};

export function TimelineEvent({ title, description, time }: TimelineEventProps): JSX.Element {
  return (
    <article className="grid grid-cols-[auto_1fr] gap-3">
      <div className="mt-1 size-3 rounded-full bg-accent" />
      <div>
        <p className="text-sm font-semibold text-text">{title}</p>
        <p className="mt-1 text-sm text-text-soft">{description}</p>
        <p className="mt-2 text-xs tabular-nums text-text-faint">{time}</p>
      </div>
    </article>
  );
}
