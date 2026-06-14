import { AppShell } from "@aurabio/ui/layout/site-header";
import { AuthPageGuard } from "@aurabio/ui/auth/auth-page-guard";
import { LoginForm } from "@aurabio/ui/auth/login-form";
import { Card } from "@aurabio/ui/ui/card";

export default function LoginPage() {
  return (
    <AppShell>
      <AuthPageGuard>
        <main className="container-grid grid min-h-[70vh] place-items-center py-16">
          <Card className="w-full max-w-md p-5 sm:p-8">
            <h1 className="font-display text-2xl font-semibold text-primary sm:text-3xl">Accede a tu plan</h1>
            <p className="mt-2 text-sm text-on-surface-variant">
              Entra con tu correo electrónico y contraseña para consultar tus evaluaciones y resultados guardados.
            </p>
            <LoginForm />
          </Card>
        </main>
      </AuthPageGuard>
    </AppShell>
  );
}
