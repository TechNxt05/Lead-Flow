import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { LeadStatus } from "@/features/leads/types/lead";

const statuses: Array<{ value: LeadStatus | "ALL"; label: string }> = [
  { value: "ALL", label: "All" },
  { value: "NEW", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "QUALIFIED", label: "Qualified" },
  { value: "PROPOSAL_SENT", label: "Proposal Sent" },
  { value: "WON", label: "Won" },
  { value: "LOST", label: "Lost" },
];

type Props = {
  value: LeadStatus | "ALL";
  onChange: (value: LeadStatus | "ALL") => void;
};

export function LeadFilters({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {statuses.map((status) => (
        <Button
          key={status.value}
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange(status.value)}
          className={cn(
            "rounded-full",
            value === status.value && "bg-primary text-primary-foreground hover:bg-primary/90",
          )}
        >
          {status.label}
        </Button>
      ))}
    </div>
  );
}
