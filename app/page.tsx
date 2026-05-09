import { AddLeadDialog } from "@/features/leads/components/add-lead-dialog";
import { LeadList } from "@/features/leads/components/lead-list";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-10 sm:px-6">
        <header className="flex items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">LeadFlow</h1>
            <p className="text-sm text-muted-foreground">
              Lightweight CRM for lead tracking and follow-up workflows.
            </p>
          </div>
          <AddLeadDialog />
        </header>

        <LeadList />
      </div>
    </main>
  );
}
