import { GateStatusBadge } from "@/components/gate-status-badge";

type PersonaCardProps = {
  name: string;
  profile: string;
  track: string;
  state: "Em preparação" | "Em defesa" | "Dominado";
  gap: string;
};

export function PersonaCard({ name, profile, track, state, gap }: PersonaCardProps): JSX.Element {
  return (
    <article className="rounded-2xl border bg-surface p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-text">{name}</h3>
          <p className="mt-1 text-sm text-text-muted">{profile}</p>
        </div>
        <GateStatusBadge status={state} />
      </div>
      <p className="mt-4 text-sm text-text-soft">{track}</p>
      <p className="mt-4 rounded-xl bg-accent-soft p-3 text-sm text-text-soft">{gap}</p>
    </article>
  );
}
