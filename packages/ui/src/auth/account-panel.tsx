"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2, LogOut, Save } from "lucide-react";
import { createBrowserClient } from "@aurabio/db/supabase/client";
import { getCurrentUser, getProfile, upsertProfile } from "@aurabio/db/queries/user";
import { Button } from "@aurabio/ui/ui/button";
import { Card } from "@aurabio/ui/ui/card";

export function AccountPanel() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const supabase = createBrowserClient();
      const user = await getCurrentUser(supabase);
      if (!user) {
        setIsLoading(false);
        return;
      }
      const profile = await getProfile(supabase);
      setEmail(user.email ?? profile?.email ?? "");
      setFullName(profile?.full_name ?? "");
      setIsLoading(false);
    }

    void load();
  }, []);

  async function save() {
    setIsSaving(true);
    setStatus(null);
    try {
      const profile = await upsertProfile({ fullName, email });
      setStatus(profile ? "Perfil actualizado." : "Inicia sesión para actualizar tu perfil.");
    } catch {
      setStatus("No se pudo actualizar el perfil. Revisa la sesión y las políticas RLS.");
    }
    setIsSaving(false);
  }

  async function logout() {
    const supabase = createBrowserClient();
    await supabase?.auth.signOut();
    router.push("/");
    router.refresh();
  }

  if (isLoading) {
    return <Card className="p-8">Cargando cuenta...</Card>;
  }

  if (!email) {
    return (
      <Card className="p-8">
        <h1 className="font-display text-3xl font-semibold text-primary">Cuenta no iniciada</h1>
        <p className="mt-3 text-on-surface-variant">Inicia sesión para guardar tu historial y ver tus resultados en cualquier dispositivo.</p>
        <Button asChild className="mt-6">
          <Link href="/login">Iniciar sesión</Link>
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-5 sm:p-8">
      <h1 className="font-display text-3xl font-semibold text-primary">Tu cuenta</h1>
      <div className="mt-6 grid gap-4">
        <label className="text-sm font-semibold text-primary">
          Nombre completo
          <input className="mt-2 w-full rounded-md border border-outline-variant px-4 py-3" value={fullName} onChange={(event) => setFullName(event.target.value)} />
        </label>
        <label className="text-sm font-semibold text-primary">
          Correo electrónico
          <input className="mt-2 w-full rounded-md border border-outline-variant px-4 py-3" value={email} disabled />
        </label>
      </div>
      {status ? <p className="mt-4 rounded-md bg-surface-muted p-3 text-sm text-on-surface-variant">{status}</p> : null}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button onClick={save} disabled={isSaving}>
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Guardar perfil
        </Button>
        <Button variant="secondary" onClick={logout}>
          <LogOut className="h-4 w-4" />
          Cerrar sesión
        </Button>
      </div>
    </Card>
  );
}
