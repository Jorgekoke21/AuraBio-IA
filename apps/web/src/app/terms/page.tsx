import { AppShell } from "@aurabio/ui/layout/site-header";
import { Card } from "@aurabio/ui/ui/card";

export default function TermsPage() {
  return (
    <AppShell>
      <main className="container-grid py-12">
        <Card className="p-8">
          <h1 className="font-display text-4xl font-semibold text-primary">Terminos</h1>
          <p className="mt-4 max-w-3xl leading-7 text-on-surface-variant">
            AuraBio AI ofrece informacion educativa y orientativa. No diagnostica, no sustituye a un profesional sanitario y no debe usarse para modificar medicacion o tratamientos.
          </p>
        </Card>
      </main>
    </AppShell>
  );
}
