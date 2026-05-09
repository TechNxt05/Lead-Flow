"use client";

import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { NoteForm } from "@/features/leads/components/note-form";
import { TimelineItem } from "@/features/leads/components/timeline-item";
import { useAddDiscussion } from "@/features/leads/hooks/use-add-discussion";
import { useUpdateLead } from "@/features/leads/hooks/use-update-lead";
import type { Lead, LeadStatus } from "@/features/leads/types/lead";

const statuses: LeadStatus[] = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL_SENT", "WON", "LOST"];

type Props = {
  lead: Lead | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function LeadTimelineDialog({ lead, open, onOpenChange }: Props) {
  const addDiscussion = useAddDiscussion();
  const updateLead = useUpdateLead();

  const timeline = useMemo(() => lead?.discussions ?? [], [lead]);

  async function handleStatusChange(status: LeadStatus) {
    if (!lead) return;
    await updateLead.mutateAsync({ id: lead.id, payload: { status } });
  }

  async function handleAddNote(payload: { note: string; followUpAt?: string | null }) {
    if (!lead) return;
    await addDiscussion.mutateAsync({ leadId: lead.id, ...payload });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl p-0 overflow-hidden">
        {lead ? (
          <div className="flex flex-col max-h-[85vh]">
            <DialogHeader className="p-6 pb-3">
              <DialogTitle className="text-xl">{lead.name}</DialogTitle>
              <p className="text-sm text-muted-foreground">
                {lead.company ?? "No company"} {lead.phone ? `• ${lead.phone}` : ""}
              </p>
            </DialogHeader>

            <div className="px-6 pb-4">
              <label className="text-xs text-muted-foreground">Status</label>
              <Select value={lead.status} onValueChange={(value) => void handleStatusChange(value as LeadStatus)}>
                <SelectTrigger className="mt-1 w-52">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status.replaceAll("_", " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <ScrollArea className="px-6 py-4 h-72">
              <div className="space-y-3">
                {timeline.length > 0 ? (
                  timeline.map((discussion) => (
                    <TimelineItem key={discussion.id} discussion={discussion} />
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No discussions yet. Add the first note below.</p>
                )}
              </div>
            </ScrollArea>

            <Separator />

            <div className="p-6 bg-muted/20">
              <NoteForm isPending={addDiscussion.isPending} onSubmit={handleAddNote} />
            </div>
          </div>
        ) : (
          <div className="p-6">
            <p className="text-sm text-muted-foreground">No lead selected.</p>
            <Button variant="outline" className="mt-4" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
