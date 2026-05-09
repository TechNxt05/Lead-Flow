import { format } from "date-fns";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatFollowUpLabel } from "@/features/leads/lib/date-utils";
import type { Discussion } from "@/features/leads/types/lead";

type Props = {
  discussion: Discussion;
};

export function TimelineItem({ discussion }: Props) {
  const followUpLabel = formatFollowUpLabel(discussion.followUpAt);

  return (
    <Card className="rounded-xl">
      <CardContent className="p-3 space-y-2">
        <div className="text-xs text-muted-foreground">
          {format(new Date(discussion.createdAt), "MMM d, h:mm a")}
        </div>
        <p className="text-sm leading-relaxed">{discussion.note}</p>
        {followUpLabel ? (
          <Badge variant="outline" className="text-xs">
            Follow-up: {followUpLabel}
          </Badge>
        ) : null}
      </CardContent>
    </Card>
  );
}
