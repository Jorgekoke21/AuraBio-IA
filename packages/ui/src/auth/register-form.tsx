"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { createBrowserClient } from "@aurabio/db/supabase/client";
import { upsertProfile } from "@aurabio/db/queries/user";
import { ConsentChecklist } from "@aurabio/ui/legal/consent-checklist";
import { Button } from "@aurabio/ui/ui/button";

export function RegisterForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    setIsSubmitting(true);

    const supabase = createBrowserClient();
    if (!supabase) {
      setError("Supabase no está configurado. Revisa las variables NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY.");
      setIsSubmitting(false);
      return;
    }

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });

    if (authError) {
      setError(authError.message);
      setIsSubmitting(false);
      return;
    }

    if (data.session) {
      await upsertProfile({ fullName, email }, supabase);
      router.push("/dashboard");
      router.refresh();
      return;
    }

    setMessage("Cuenta creada. Revisa tu correo si Supabase requiere confirmación antes de iniciar sesión.");
    setIsSubmitting(false);
  }

  return (
    <>
      <form className="space-y-4" onSubmit={submit}>
        <input
          className="w-full rounded-md border border-outline-variant bg-white px-4 py-3"
          placeholder="Nombre completo"
          autoComplete="name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
        />
        <input
          className="w-full rounded-md border border-outline-variant bg-white px-4 py-3"
          placeholder="Correo electrónico"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <input
          className="w-full rounded-md border border-outline-variant bg-white px-4 py-3"
          placeholder="Contraseña"
          type="password"
          autoComplete="new-password"
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        <ConsentChecklist />
        {error ? <p className="rounded-md bg-surface-muted p-3 text-sm font-semibold text-error">{error}</p> : null}
        {message ? <p className="rounded-md bg-surface-muted p-3 text-sm font-semibold text-primary">{message}</p> : null}
        <Button className="w-full" disabled={isSubmitting} type="submit">
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Crear cuenta
        </Button>
      </form>
      <p className="mt-5 text-sm text-on-surface-variant">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-semibold text-primary">
          Entrar
        </Link>
      </p>
    </>
  );
}
