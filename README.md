# AuraBio AI

Plataforma health-tech de suplementación personalizada orientativa. Un assessment de 15 preguntas alimenta un motor determinista de scoring y seguridad; OpenAI solo redacta la explicación y dispone de fallback local.

AuraBio no diagnostica, no trata enfermedades, no promete curas y no recomienda cambiar medicación. Las recomendaciones no sustituyen a un profesional sanitario.

## Stack y estructura

- Next.js 15 App Router, React 19, TypeScript y Tailwind CSS 4.
- Supabase Auth y persistencia opcional.
- OpenAI Responses API para explicaciones.
- Stripe preparado parcialmente para suscripciones.

```text
apps/web       Aplicación, páginas y Route Handlers
packages/ui    Componentes React y sistema visual
packages/core  Dominio, assessment, scoring y seguridad
packages/ai    OpenAI, validación y fallback
packages/db    Clientes, queries y tipos Supabase
supabase       SQL de referencia y migraciones
docs           Documentación técnica y de producto
```

## Desarrollo local

```bash
npm install
copy .env.example .env.local
npm run dev
```

La app abre en `http://localhost:3000`. Puede funcionar sin integraciones: usa `localStorage`, explicación local y respuestas controladas de Stripe.

Scripts reales:

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Las variables se documentan en [docs/04-env-variables.md](docs/04-env-variables.md). `.env.local` debe estar en la raíz del monorepo.

## Flujo principal

`/assessment` → perfil normalizado → reglas de seguridad → scoring → explicación OpenAI/fallback → guardado local/Supabase → `/results`.

## Estado

Home, assessment, results, marketplace, fichas y motor están implementados. Supabase necesita validación contra un proyecto real. Stripe, carrito, suscripciones y panel admin real siguen incompletos. Véanse [limitaciones](docs/13-known-issues.md) y [roadmap](docs/14-roadmap.md).

## Documentación

1. [Visión general](docs/01-overview.md)
2. [Arquitectura](docs/02-architecture.md)
3. [Puesta en marcha local](docs/03-setup-local.md)
4. [Variables de entorno](docs/04-env-variables.md)
5. [Rutas](docs/05-routes.md)
6. [Flujo del assessment](docs/06-assessment-flow.md)
7. [Motor de recomendación](docs/07-recommendation-engine.md)
8. [IA y fallback](docs/08-ai-and-fallback.md)
9. [Supabase](docs/09-supabase.md)
10. [Sistema de diseño](docs/10-design-system.md)
11. [Seguridad médica](docs/11-medical-safety.md)
12. [Despliegue](docs/12-deployment.md)
13. [Limitaciones conocidas](docs/13-known-issues.md)
14. [Roadmap](docs/14-roadmap.md)

Antes de cambiar scoring, reglas médicas, evidencia, prompts o SQL, revisar [docs/11-medical-safety.md](docs/11-medical-safety.md) y solicitar aprobación explícita.
