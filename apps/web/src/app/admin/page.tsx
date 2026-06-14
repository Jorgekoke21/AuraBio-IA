import { AppShell } from "@aurabio/ui/layout/site-header";
import { Badge } from "@aurabio/ui/ui/badge";
import { Card } from "@aurabio/ui/ui/card";

const tables = ["usuarios", "assessments", "recomendaciones", "suplementos", "productos"];

export default function AdminPage() {
  // TODO: validar rol `admin` desde Supabase antes de mostrar datos reales.
  return (
    <AppShell>
      <main className="container-grid py-12">
        <Badge tone="red">Administración de ejemplo protegida por rol</Badge>
        <h1 className="mt-4 font-display text-4xl font-semibold text-primary">Panel administrativo</h1>
        <p className="mt-4 text-on-surface-variant">Primera versión visual. Al conectar Supabase, protege esta ruta con rol `admin` en profiles.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {tables.map((table, index) => (
            <Card key={table} className="p-6">
              <p className="text-sm font-semibold uppercase text-on-surface-variant">{table}</p>
              <p className="mt-4 font-display text-3xl font-semibold text-primary">{[128, 42, 39, 14, 7][index]}</p>
            </Card>
          ))}
        </div>
        <Card className="mt-8 overflow-hidden">
          <div className="grid grid-cols-5 border-b border-outline-variant bg-surface-muted p-4 text-sm font-semibold text-primary">
              <span>Tipo</span><span>ID</span><span>Estado</span><span>Riesgo</span><span>Creado</span>
          </div>
          {["assessment", "recommendation", "product"].map((row, index) => (
            <div key={row} className="grid grid-cols-5 p-4 text-sm text-on-surface-variant">
              <span>{row}</span><span>ejemplo-{index + 1}</span><span>activo</span><span>{index === 0 ? "moderado" : "bajo"}</span><span>2026-06-05</span>
            </div>
          ))}
        </Card>
      </main>
    </AppShell>
  );
}
