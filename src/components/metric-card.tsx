import { LucideIcon } from "lucide-react";

type MetricCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
};

export function MetricCard({ icon: Icon, label, value, detail }: MetricCardProps): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-text-muted">{label}</p>
        <Icon aria-hidden="true" className="size-5 text-accent" />
      </div>
      <p className="mt-4 text-3xl font-semibold tabular-nums text-text">{value}</p>
      <p className="mt-2 text-sm text-text-soft">{detail}</p>
    </article>
  );
}
