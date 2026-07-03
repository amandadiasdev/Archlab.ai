import { cn } from "@/lib/utils";

type GateStatus = "Em preparação" | "Em defesa" | "Dominado";

type GateStatusBadgeProps = {
  status: GateStatus;
};

const statusClassName: Record<GateStatus, string> = {
  "Em preparação": "bg-info/15 text-info",
  "Em defesa": "bg-accent-soft text-accent-strong",
  Dominado: "bg-success/15 text-success",
};

export function GateStatusBadge({ status }: GateStatusBadgeProps): JSX.Element {
  return (
    <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", statusClassName[status])}>
      {status}
    </span>
  );
}
