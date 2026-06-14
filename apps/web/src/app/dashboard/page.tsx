import { DashboardPanel } from "@aurabio/ui/dashboard/dashboard-panel";
import { AppShell } from "@aurabio/ui/layout/site-header";

export default function DashboardPage() {
  return (
    <AppShell>
      <main className="container-grid flex-1 py-12">
        <DashboardPanel />
      </main>
    </AppShell>
  );
}
