import { CalendarClock, Clock3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatFollowUpLabel, formatRelativeTime } from "@/features/leads/lib/date-utils";
import { getLatestDiscussionDate, getLatestDiscussionNote, isLeadOverdue } from "@/features/leads/lib/lead-utils";
import type { Lead } from "@/features/leads/types/lead";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/features/leads/components/status-badge";

type Props = {
  lead: Lead;
  onClick: () => void;
};

export function LeadCard({ lead, onClick }: Props) {
  const lastNote = getLatestDiscussionNote(lead);
  const lastDiscussionDate = getLatestDiscussionDate(lead);
  const followUpLabel = formatFollowUpLabel(lead.followUpAt);
  const overdue = isLeadOverdue(lead);

  return (
    <button type="button" className="w-full text-left" onClick={onClick}>
      <Card
        className={cn(
          "rounded-xl transition-all hover:shadow-md hover:border-primary/30",
          overdue && "border-red-300 bg-red-50/60",
        )}
      >
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold text-base">{lead.name}</h3>
              <p className="text-sm text-muted-foreground">{lead.company ?? "No company"}</p>
            </div>
            <StatusBadge status={lead.status} />
          </div>

          <p className="text-sm line-clamp-2">{lastNote}</p>

          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground items-center">
            <span className="inline-flex items-center gap-1">
              <Clock3 className="size-3.5" />
              {formatRelativeTime(lastDiscussionDate)}
            </span>
            {followUpLabel ? (
              <Badge
                variant="outline"
                className={cn(
                  "inline-flex items-center gap-1",
                  overdue && "border-red-300 text-red-700 bg-red-100",
                )}
              >
                <CalendarClock className="size-3.5" />
                {overdue ? `Overdue: ${followUpLabel}` : `Follow-up: ${followUpLabel}`}
              </Badge>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </button>
  );
}
