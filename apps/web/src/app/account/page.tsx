import { AccountPanel } from "@aurabio/ui/auth/account-panel";
import { AppShell } from "@aurabio/ui/layout/site-header";

export default function AccountPage() {
  return (
    <AppShell>
      <main className="container-grid flex-1 py-12">
        <AccountPanel />
      </main>
    </AppShell>
  );
}
