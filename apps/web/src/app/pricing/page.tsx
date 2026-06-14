import Link from "next/link";
import { Check } from "lucide-react";
import { AppShell } from "@aurabio/ui/layout/site-header";
import { Badge } from "@aurabio/ui/ui/badge";
import { Button } from "@aurabio/ui/ui/button";
import { Card } from "@aurabio/ui/ui/card";

const plans = [
  { name: "Gratis", price: "0€", cta: "Empezar ahora", features: ["Preguntas básicas", "Plan orientativo", "Tienda visible"] },
  { name: "Pro mensual", price: "19€", cta: "Activar Pro", features: ["Análisis avanzado", "Razonamiento de IA extendido", "Historial de evaluaciones"] },
  { name: "Premium", price: "49€", cta: "Activar Premium", features: ["Protocolos ampliados", "Prioridad en tienda", "Informes para profesional sanitario"] },
];

export default function PricingPage() {
  return (
    <AppShell>
      <main className="container-grid py-12">
        <Badge tone="gold">Suscripcion</Badge>
        <h1 className="mt-4 font-display text-4xl font-semibold text-primary">Planes preparados para Stripe</h1>
        <p className="mt-4 text-on-surface-variant">Las llamadas de pago quedan preparadas y devuelven un estado pendiente si todavía no hay claves configuradas.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <Card key={plan.name} className={`p-6 ${index === 1 ? "border-primary" : ""}`}>
              <h2 className="font-display text-2xl font-semibold text-primary">{plan.name}</h2>
              <p className="mt-4 font-display text-4xl font-bold text-primary">{plan.price}</p>
              <ul className="mt-6 space-y-3 text-sm text-on-surface-variant">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="h-4 w-4 text-leaf-green" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8 w-full" variant={index === 0 ? "secondary" : "default"}>
                <Link href="/api/stripe/checkout">{plan.cta}</Link>
              </Button>
            </Card>
          ))}
        </div>
      </main>
    </AppShell>
  );
}
