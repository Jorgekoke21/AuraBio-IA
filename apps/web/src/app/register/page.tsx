import { RegisterForm } from "@aurabio/ui/auth/register-form";
import { AuthPageGuard } from "@aurabio/ui/auth/auth-page-guard";
import { MedicalDisclaimer } from "@aurabio/ui/legal/medical-disclaimer";
import { AppShell } from "@aurabio/ui/layout/site-header";
import { Card } from "@aurabio/ui/ui/card";

export default function RegisterPage() {
  return (
    <AppShell>
      <AuthPageGuard>
        <main className="container-grid grid gap-8 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h1 className="text-balance font-display text-3xl font-semibold text-primary sm:text-4xl">Crea tu cuenta AuraBio AI</h1>
            <p className="mt-4 text-on-surface-variant">
              Guarda tu historial de evaluaciones y resultados. Las recomendaciones siguen siendo orientativas.
            </p>
            <div className="mt-6">
              <MedicalDisclaimer />
            </div>
          </div>
          <Card className="p-5 sm:p-8">
            <RegisterForm />
          </Card>
        </main>
      </AuthPageGuard>
    </AppShell>
  );
}
