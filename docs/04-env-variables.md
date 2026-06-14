# 04 · Variables de entorno

Plantilla: [`.env.example`](../.env.example) en la raíz. Copia a `.env.local` **en la raíz del monorepo** (no en `apps/web`): `apps/web/next.config.ts` carga la configuración desde ahí con `@next/env`.

**Ninguna variable es obligatoria para arrancar en local** — cada integración degrada de forma controlada (ver columna "Sin configurar").

| Variable | Ámbito | Para qué sirve | Sin configurar |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Pública (bundle) | URL del proyecto Supabase | No hay auth ni persistencia remota; la app funciona en modo localStorage |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Pública (bundle) | Anon key de Supabase; segura solo porque RLS está activo | Igual que la anterior |
| `OPENAI_API_KEY` | **Privada (solo servidor)** | Redacción de la explicación del plan (`gpt-4.1-mini` vía `/api/ai/explain`) | Se usa el fallback local determinista (badge "Análisis local" en /results) |
| `STRIPE_SECRET_KEY` | **Privada (solo servidor)** | Crear sesiones de Checkout y validar webhooks | `/api/stripe/checkout` y `/api/webhooks/stripe` devuelven `pendiente_configuracion` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Pública (bundle) | Prevista para Stripe.js en cliente | Sin uso activo todavía (**pendiente/futuro**) |
| `STRIPE_WEBHOOK_SECRET` | **Privada (solo servidor)** | Verificar la firma de eventos en `/api/webhooks/stripe` | El webhook responde `pendiente_configuracion` |
| `STRIPE_PRO_PRICE_ID` | Privada (servidor) | Price ID de la suscripción Pro usada por `/api/stripe/checkout` | Checkout devuelve estado pendiente |
| `STRIPE_PREMIUM_PRICE_ID` | Privada (servidor) | Price ID del plan Premium (**pendiente/futuro**: aún no lo consume ninguna ruta) | Sin efecto |
| `NEXT_PUBLIC_APP_URL` | Pública | URL base para `success_url`/`cancel_url` de Stripe | Por defecto `http://localhost:3000` |

## Reglas de seguridad

- Las variables `NEXT_PUBLIC_*` **se incluyen en el bundle del navegador**: nunca pongas ahí secretos.
- `OPENAI_API_KEY`, `STRIPE_SECRET_KEY` y `STRIPE_WEBHOOK_SECRET` solo se leen en código de servidor (API routes / `packages/ai`).
- **`SUPABASE_SERVICE_ROLE_KEY` no existe y no debe añadirse a la app web.** Todo el acceso a datos pasa por la anon key + Row Level Security.
- `.env.local` está en `.gitignore`; jamás subir claves reales al repositorio.

En producción, configura las mismas variables en el panel del proveedor de hosting (ver [12-deployment.md](./12-deployment.md)).
