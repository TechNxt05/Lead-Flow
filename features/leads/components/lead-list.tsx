"use client";

import { useMemo, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { LeadCard } from "@/features/leads/components/lead-card";
import { LeadFilters } from "@/features/leads/components/lead-filters";
import { LeadTimelineDialog } from "@/features/leads/components/lead-timeline-dialog";
import { SearchBar } from "@/features/leads/components/search-bar";
import { useDebouncedValue } from "@/features/leads/hooks/use-debounced-value";
import { useLeads } from "@/features/leads/hooks/use-leads";
import { splitLeadsByFollowUp } from "@/features/leads/lib/lead-utils";
import type { Lead, LeadStatus } from "@/features/leads/types/lead";

function LoadingState() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, index) => (
        <Card key={index} className="rounded-xl">
          <CardContent className="p-4 space-y-3">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-48" />
            <Skeleton className="h-3 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function LeadList() {
  const { data: leads = [], isLoading, isError } = useLeads();
  const [selectedStatus, setSelectedStatus] = useState<LeadStatus | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 250);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const filteredLeads = useMemo(() => {
    const normalizedSearch = debouncedSearch.trim().toLowerCase();
    return leads.filter((lead) => {
      const statusMatch = selectedStatus === "ALL" || lead.status === selectedStatus;
      const searchMatch = !normalizedSearch || lead.name.toLowerCase().includes(normalizedSearch);
      return statusMatch && searchMatch;
    });
  }, [leads, debouncedSearch, selectedStatus]);

  const { todaysFollowUps, rest } = useMemo(
    () => splitLeadsByFollowUp(filteredLeads),
    [filteredLeads],
  );

  return (
    <>
      <section className="sticky top-0 z-10 bg-background/95 backdrop-blur py-4 space-y-3 border-b">
        <SearchBar value={search} onChange={setSearch} />
        <LeadFilters value={selectedStatus} onChange={setSelectedStatus} />
      </section>

      <section className="pt-6 space-y-6">
        {isLoading ? (
          <LoadingState />
        ) : isError ? (
          <Card className="rounded-xl border-red-200 bg-red-50">
            <CardContent className="p-4 text-red-700 text-sm">
              Failed to load leads. Please refresh and try again.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="space-y-3">
              <h2 className="text-xs tracking-wide uppercase text-muted-foreground">Today's Follow-ups</h2>
              {todaysFollowUps.length > 0 ? (
                todaysFollowUps.map((lead) => (
                  <LeadCard key={lead.id} lead={lead} onClick={() => setSelectedLead(lead)} />
                ))
              ) : (
                <Card className="rounded-xl">
                  <CardContent className="p-4 text-sm text-muted-foreground">
                    No follow-ups due today.
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="space-y-3 pb-8">
              <h2 className="text-xs tracking-wide uppercase text-muted-foreground">All Leads</h2>
              {rest.length > 0 ? (
                rest.map((lead) => (
                  <LeadCard key={lead.id} lead={lead} onClick={() => setSelectedLead(lead)} />
                ))
              ) : (
                <Card className="rounded-xl">
                  <CardContent className="p-4 text-sm text-muted-foreground">
                    No leads match your current filters.
                  </CardContent>
                </Card>
              )}
            </div>
          </>
        )}
      </section>

      <LeadTimelineDialog
        lead={selectedLead}
        open={Boolean(selectedLead)}
        onOpenChange={(open) => {
          if (!open) setSelectedLead(null);
        }}
      />
    </>
  );
}
