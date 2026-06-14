"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { createBrowserClient } from "@aurabio/db/supabase/client";
import { Card } from "@aurabio/ui/ui/card";

export function AuthPageGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    let active = true;

    async function checkSession() {
      const supabase = createBrowserClient();
      if (!supabase) {
        if (active) setIsChecking(false);
        return;
      }

      const { data } = await supabase.auth.getUser();
      if (!active) return;

      if (data.user) {
        router.replace("/dashboard");
        return;
      }

      setIsChecking(false);
    }

    void checkSession();
    return () => {
      active = false;
    };
  }, [router]);

  if (isChecking) {
    return (
      <main className="container-grid grid min-h-[70vh] place-items-center py-16">
        <Card className="w-full max-w-md p-8">
          <p className="text-sm font-semibold text-primary">Comprobando sesión...</p>
        </Card>
      </main>
    );
  }

  return children;
}
