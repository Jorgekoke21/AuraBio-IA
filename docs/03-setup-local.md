# 03 · Puesta en marcha local

## Requisitos

- **Node.js ≥ 18.18** (Next.js 15). El desarrollo actual usa **Node 20.x** (probado con v20.19.0). No hay `.nvmrc` ni campo `engines`; si usas nvm, `nvm use 20`.
- npm (el repo usa npm workspaces y `package-lock.json`; no usar pnpm/yarn).

## Pasos

```bash
# 1. Instalar dependencias (desde la raíz del monorepo)
npm install

# 2. Variables de entorno (opcional para arrancar)
#    Copia la plantilla y rellena lo que vayas a usar.
#    .env.local debe estar en la RAÍZ del monorepo (next.config.ts la carga con @next/env).
cp .env.example .env.local

# 3. Desarrollo
npm run dev          # http://localhost:3000

# 4. Build de producción + verificación de tipos/lint
npm run build

# 5. Lint suelto
npm run lint
```

> La app **funciona sin ninguna variable configurada**: sin Supabase no hay sesión (modo localStorage), sin OpenAI se usa el fallback local y sin Stripe las rutas de pago devuelven `pendiente_configuracion`. Ver [04-env-variables.md](./04-env-variables.md).

## Scripts reales

Definidos en el `package.json` raíz (delegan en el workspace `@aurabio/web`):

| Script | Hace |
| --- | --- |
| `npm run dev` | `next dev` en `apps/web` |
| `npm run build` | `next build` (incluye typecheck y lint de Next) |
| `npm run start` | `next start` (sirve el build) |
| `npm run lint` | `eslint` en `apps/web` |

No existen scripts de test ni de typecheck independientes.

## Errores comunes

| Síntoma | Causa | Solución |
| --- | --- | --- |
| `EPERM: operation not permitted, open '...\.next\trace'` al hacer `npm run build` (Windows) | Hay un `next dev` corriendo que bloquea `.next` | Para el dev server (o mata los procesos `node` del proyecto) y borra `apps/web/.next` antes de compilar |
| Componentes compartidos sin estilos (header roto, cards planas) | Se han tocado/eliminado las directivas `@source` de `globals.css` | Restaurarlas; ver [02-architecture.md](./02-architecture.md) |
| La sesión no funciona en local | Faltan `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` o la migración no está aplicada | Configurar proyecto Supabase y aplicar `supabase/migrations/` ([09-supabase.md](./09-supabase.md)) |
| La explicación del plan dice "Análisis local" | `OPENAI_API_KEY` no configurada (comportamiento esperado: fallback) | Configurar la clave solo si se quiere la redacción por IA |
