import { AppShell } from "@aurabio/ui/layout/site-header";
import { Card } from "@aurabio/ui/ui/card";

export default function PrivacyPage() {
  return (
    <AppShell>
      <main className="container-grid py-12">
        <Card className="p-8">
          <h1 className="font-display text-4xl font-semibold text-primary">Politica de privacidad</h1>
          <p className="mt-4 max-w-3xl leading-7 text-on-surface-variant">
            Pagina informativa del MVP. La plataforma esta preparada para Supabase, pero no debes introducir datos de salud reales hasta configurar las politicas, consentimientos y controles de produccion.
          </p>
        </Card>
      </main>
    </AppShell>
  );
}
