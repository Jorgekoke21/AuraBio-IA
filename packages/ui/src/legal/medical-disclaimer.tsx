import { AlertTriangle } from "lucide-react";

export function MedicalDisclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex gap-3 rounded-lg border border-outline-variant bg-surface-muted p-4 text-sm text-on-surface-variant">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-science-blue" aria-hidden />
      <p>
        <strong className="text-primary">Esto no es un diagnóstico médico.</strong>{" "}
        {compact
          ? "Consulta a tu médico antes de iniciar cualquier protocolo."
          : "AuraBio AI ofrece información orientativa basada en tus respuestas. No sustituye la consulta profesional, no cambia medicación y no garantiza resultados."}
      </p>
    </div>
  );
}
