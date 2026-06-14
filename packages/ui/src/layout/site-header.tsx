"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Activity, Home, Leaf, Menu, ShoppingBag, UserRound, X } from "lucide-react";
import { AuthNav } from "@aurabio/ui/layout/auth-nav";
import { Button } from "@aurabio/ui/ui/button";

const navItems = [
  { href: "/marketplace", label: "Productos" },
  { href: "/#objetivos", label: "Tu objetivo" },
  { href: "/#science", label: "Ciencia" },
  { href: "/assessment", label: "Evaluación IA" },
  { href: "/dashboard", label: "Mi plan" },
];

/** Un enlace de ruta está activo en su ruta y subrutas; los anclajes (#) nunca se marcan. */
function isActivePath(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function BrandMark({
  className = "",
  compactOnMobile = false,
}: {
  className?: string;
  compactOnMobile?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-accent-gold">
        <Leaf className="h-4 w-4" aria-hidden />
      </span>
      <span>
        AuraBio
        <span className={compactOnMobile ? "hidden min-[390px]:inline" : ""}> AI</span>
      </span>
    </span>
  );
}

/** Menú lateral para <1280px: da acceso a los enlaces centrales y a la cuenta
    que en tablet/móvil no caben en el header. Drawer propio (no hay Sheet en el
    proyecto), accesible: rol dialog, cierre con Escape, overlay y al navegar. */
function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  // El portal a document.body solo puede montarse en cliente; este guard evita
  // mismatch de hidratación.
  const [mounted, setMounted] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Abrir menú"
        aria-expanded={open}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-primary transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary xl:hidden"
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      {/* Portal a document.body: el <header> tiene backdrop-filter, que crea un
          bloque contenedor para position:fixed. Renderizar el drawer fuera del
          header garantiza que el overlay/panel se anclen al viewport (no al
          header) y queden por encima de la bottom nav. */}
      {mounted && open
        ? createPortal(
            <div className="fixed inset-0 z-100 xl:hidden" role="dialog" aria-modal="true" aria-label="Menú de navegación">
              <button
                type="button"
                aria-label="Cerrar menú"
                onClick={close}
                className="absolute inset-0 h-full w-full cursor-default bg-ink/40 backdrop-blur-sm"
              />
              <div className="absolute inset-y-0 right-0 flex h-dvh w-[min(20rem,86vw)] flex-col border-l border-outline-variant/60 bg-clinical-white shadow-lift">
                <div className="flex h-16 shrink-0 items-center justify-between border-b border-outline-variant/60 px-5">
                  <span className="font-display text-base font-semibold text-primary">Menú</span>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Cerrar menú"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <X className="h-5 w-5" aria-hidden />
                  </button>
                </div>
                <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4" aria-label="Navegación">
                  {navItems.map((item) => {
                    const active = isActivePath(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          active ? "bg-surface-muted font-semibold text-primary" : "text-on-surface-variant hover:bg-surface-muted hover:text-primary"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
                <div className="flex shrink-0 items-center gap-2 border-t border-outline-variant/60 p-4">
                  <AuthNav onNavigate={close} />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-outline-variant/60 bg-clinical-white/90 backdrop-blur-md">
        <div className="container-grid flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-4 md:h-[72px]">
          <Link href="/" className="shrink-0 text-primary" aria-label="AuraBio AI, inicio">
            <BrandMark compactOnMobile className="text-lg sm:text-xl" />
          </Link>
          {/* Enlaces centrales: solo en desktop real (≥1280px). En tablet/iPad
              se ocultan para evitar que se pisen con la zona de cuenta. */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 xl:flex" aria-label="Navegación principal">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "relative text-sm font-semibold text-primary after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-primary"
                      : "text-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          {/* Header completo (cuenta + Salir + CTA): solo desktop ≥1280px. */}
          <div className="hidden items-center gap-2 xl:flex">
            <AuthNav />
            <Button asChild variant="accent" size="sm" className="px-5">
              <Link href="/assessment">Empezar evaluación</Link>
            </Button>
          </div>
          {/* Header compacto: móvil y tablet/iPad (<1280px). CTA + botón de menú;
              los enlaces centrales y la cuenta viven dentro del menú lateral. */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2 xl:hidden">
            <Button asChild variant="accent" size="sm" className="px-4 sm:px-5">
              <Link href="/assessment">
                <span className="md:hidden">Empezar</span>
                <span className="hidden md:inline">Empezar evaluación</span>
              </Link>
            </Button>
            <MobileMenu pathname={pathname} />
          </div>
        </div>
      </header>
      <nav
        className="fixed bottom-0 left-0 z-50 grid w-full grid-cols-4 border-t border-outline-variant bg-clinical-white/95 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden"
        aria-label="Navegación móvil"
      >
        {[
          { href: "/", icon: Home, label: "Inicio" },
          { href: "/assessment", icon: Activity, label: "Evaluación" },
          { href: "/marketplace", icon: ShoppingBag, label: "Tienda" },
          { href: "/dashboard", icon: UserRound, label: "Mi plan" },
        ].map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-md px-1 py-1 text-xs transition-colors ${
                active ? "font-semibold text-primary" : "font-medium text-on-surface-variant hover:text-primary"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

const footerExplore = [
  { href: "/marketplace", label: "Productos" },
  { href: "/assessment", label: "Evaluación IA" },
  { href: "/dashboard", label: "Mi plan" },
  { href: "/pricing", label: "Planes" },
];

const footerLegal = [
  { href: "/privacy", label: "Política de privacidad" },
  { href: "/terms", label: "Términos de uso" },
  { href: "/#science", label: "Estudios y evidencia" },
  { href: "/#disclaimer", label: "Aviso médico" },
];

function SiteFooter() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-grid grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.4fr] md:py-16">
        <div>
          <BrandMark className="text-white" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
            Suplementación personalizada con criterio, evidencia y seguridad.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-gold">Explorar</p>
          <ul className="mt-4 space-y-3 text-sm">
            {footerExplore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/80 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-gold">Legal</p>
          <ul className="mt-4 space-y-3 text-sm">
            {footerLegal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/80 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-gold">Novedades</p>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Evidencia nueva, productos y mejoras de la evaluación, sin ruido.
          </p>
          {/* Input estático: la suscripción real no existe todavía. */}
          <div className="mt-4 flex min-w-0 overflow-hidden rounded-full border border-white/20 bg-white/5">
            <input
              type="email"
              placeholder="Tu email"
              aria-label="Tu email (próximamente)"
              disabled
              className="h-11 min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/40"
            />
            <span className="flex shrink-0 items-center bg-accent-gold px-3 text-xs font-semibold text-primary sm:px-5 sm:text-sm">
              Próximamente
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-grid flex flex-col gap-3 py-6 text-xs leading-5 text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} AuraBio AI. Recomendaciones orientativas, nunca diagnósticos.</p>
          <p className="max-w-md">
            AuraBio no diagnostica, no sustituye a tu médico y no promete curas. Ante medicación o tratamiento, consulta primero.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
      <SiteHeader />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter />
    </div>
  );
}
