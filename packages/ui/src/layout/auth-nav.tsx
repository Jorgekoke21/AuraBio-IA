"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { LogOut, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { createBrowserClient } from "@aurabio/db/supabase/client";
import { Button } from "@aurabio/ui/ui/button";

function getAccountLabel(user: User) {
  const fullName = user.user_metadata.full_name;
  if (typeof fullName === "string" && fullName.trim()) {
    return fullName.trim().split(/\s+/)[0];
  }

  return user.email ?? "Mi cuenta";
}

export function AuthNav({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSigningOut, setIsSigningOut] = useState(false);

  useEffect(() => {
    const supabase = createBrowserClient();
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let active = true;

    void supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      setUser(data.user);
      setIsLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function logout() {
    const supabase = createBrowserClient();
    if (!supabase) return;

    setIsSigningOut(true);
    const { error } = await supabase.auth.signOut();
    if (error) {
      setIsSigningOut(false);
      return;
    }

    setUser(null);
    onNavigate?.();
    router.push("/");
    router.refresh();
  }

  if (isLoading) {
    return (
      <span
        className={`h-9 animate-pulse rounded-full bg-surface-muted ${compact ? "w-9" : "w-20"}`}
        aria-label="Comprobando sesión"
      />
    );
  }

  if (!user) {
    return (
      <Button asChild variant="ghost" size="sm">
        <Link href="/login" onClick={onNavigate}>Acceder</Link>
      </Button>
    );
  }

  const label = getAccountLabel(user);

  if (compact) {
    return (
      <Button asChild variant="ghost" size="sm" title={user.email ?? "Mi cuenta"}>
        <Link href="/account" onClick={onNavigate}>
          <UserRound className="h-4 w-4" aria-hidden />
          Cuenta
        </Link>
      </Button>
    );
  }

  return (
    <>
      <Button asChild variant="ghost" size="sm" title={user.email ?? "Mi cuenta"}>
        <Link href="/account" onClick={onNavigate}>
          <UserRound className="h-4 w-4" aria-hidden />
          <span className="max-w-32 truncate">{label}</span>
        </Link>
      </Button>
      <Button variant="ghost" size="sm" onClick={logout} disabled={isSigningOut}>
        <LogOut className="h-4 w-4" aria-hidden />
        Salir
      </Button>
    </>
  );
}
