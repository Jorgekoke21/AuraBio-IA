# 02 · Arquitectura

## Monorepo npm (workspaces)

```text
aurabio-ai/
├── apps/
│   └── web/            # Aplicación Next.js 15 (App Router) + API routes
├── packages/
│   ├── ui/             # Componentes React reutilizables (sin lógica médica)
│   ├── core/           # Dominio: tipos, datos, scoring, motor, reglas de seguridad
│   ├── ai/             # Cliente OpenAI, prompt, validación Zod y fallback local
│   └── db/             # Cliente Supabase, queries y tipos de base de datos
├── supabase/
│   ├── schema.sql      # Schema completo de referencia
│   └── migrations/     # Migraciones SQL versionadas
└── docs/               # Esta documentación
```

Los workspaces se declaran en el `package.json` raíz (`apps/*`, `packages/*`). Los scripts raíz (`dev`, `build`, `start`, `lint`) delegan en `@aurabio/web`. Next.js transpila los paquetes internos vía `transpilePackages` en `apps/web/next.config.ts`.

## Responsabilidad de cada paquete

| Paquete | Contiene | Regla |
| --- | --- | --- |
| `apps/web` | Rutas App Router, API routes (`/api/ai/explain`, `/api/stripe/*`), layout raíz, `globals.css` (tokens Tailwind v4), config Stripe | No contiene componentes propios: vienen de `@aurabio/ui` |
| `packages/ui` | Header/footer (`layout/site-header.tsx`), home, marketplace, ficha, assessment, results, auth, primitivas (`ui/button|card|badge`), `ProductVisual` | Puede importar tipos/datos de core y queries de db; **no duplica reglas médicas** |
| `packages/core` | Tipos del dominio, 15 preguntas, 8 productos, base de suplementos, `createAssessmentProfile`, scoring, `generateRecommendation`, `safety-rules`, indicadores de perfil | Lógica pura, reutilizable por web/móvil/backend; **no tocar sin revisión** |
| `packages/ai` | `generateAiExplanation` (orquestador), cliente OpenAI (`gpt-4.1-mini`, salida JSON estricta), prompt de sistema, schema Zod, fallback local | La IA **explica** un resultado ya calculado; nunca lo decide |
| `packages/db` | `createBrowserClient`/`createServerClient`, `getCurrentUser`, `upsertProfile`, `saveAssessment`, `saveRecommendationResult`, `getLatestRecommendationResult`, `getRecommendationHistory` | Usa anon key + RLS; la service role key no existe en la app |

## Flujo de datos

```text
Usuario
  ↓ responde 15 preguntas (AssessmentChat, packages/ui)
Assessment
  ↓ createAssessmentProfile (packages/core)
Perfil normalizado
  ↓ POST /api/ai/explain (validación Zod) — con fallback cliente si la API falla
Motor de recomendación (packages/core)
  ├─ detectRiskFlags → riskLevel
  ├─ isSupplementAllowed (exclusiones por seguridad)
  ├─ scoreSupplement (≥50, top 5, orden por afinidad)
  └─ generateExplanation → OpenAI o fallback local (packages/ai)
Resultado (RecommendationResult)
  ├─ localStorage (siempre)
  └─ Supabase: assessments + recommendation_results (si hay sesión)
  ↓
/results → /marketplace/[slug]
```

## Decisiones de arquitectura

- **No existe `apps/api`**: los Route Handlers de Next cubren el MVP. Crear un backend separado solo si volumen/seguridad lo exigen.
- **Tailwind v4 sin `tailwind.config.ts`**: tema y fuentes viven en `apps/web/src/app/globals.css`. Las directivas `@source` que apuntan a `packages/ui` y `packages/core` son **críticas**: si se eliminan, las clases usadas solo en componentes compartidos desaparecen del CSS generado.
- **Motor híbrido, no modelo clínico**: reglas + scoring deterministas; la IA es una capa de redacción con validación estructural.
