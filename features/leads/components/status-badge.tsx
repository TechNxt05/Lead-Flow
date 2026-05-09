import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { LeadStatus } from "@/features/leads/types/lead";

const statusConfig: Record<LeadStatus, { label: string; className: string }> = {
  NEW: { label: "New", className: "bg-green-100 text-green-800 border-green-200" },
  CONTACTED: {
    label: "Contacted",
    className: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  QUALIFIED: { label: "Qualified", className: "bg-blue-100 text-blue-800 border-blue-200" },
  PROPOSAL_SENT: {
    label: "Proposal Sent",
    className: "bg-purple-100 text-purple-800 border-purple-200",
  },
  WON: { label: "Won", className: "bg-zinc-200 text-zinc-800 border-zinc-300" },
  LOST: { label: "Lost", className: "bg-red-100 text-red-800 border-red-200" },
};

type Props = {
  status: LeadStatus;
  className?: string;
};

export function StatusBadge({ status, className }: Props) {
  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={cn("font-medium", config.className, className)}>
      {config.label}
    </Badge>
  );
}
