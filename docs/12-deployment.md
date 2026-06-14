# 12 · Despliegue

## Estado

El repositorio no fija proveedor, infraestructura como código ni pipeline CI/CD. Es una aplicación Next.js 15 compatible con un proveedor Node que soporte App Router y Route Handlers; Vercel es una opción orientativa, no una decisión registrada.

## Comandos

```bash
npm install
npm run build
npm run start
```

El directorio de trabajo debe ser la raíz del monorepo. Los scripts delegan en `@aurabio/web`. `apps/web/next.config.ts` carga las variables desde la raíz con `@next/env`.

## Variables de producción

Configurar según las integraciones activas:

- Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- OpenAI: `OPENAI_API_KEY`.
- Stripe: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRO_PRICE_ID`.
- URL: `NEXT_PUBLIC_APP_URL`.
- Actualmente sin uso efectivo en cliente/ruta: `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_PREMIUM_PRICE_ID`.

No configurar una service role key en la aplicación web.

## Antes de desplegar

1. Ejecutar `npm run lint` y `npm run build`.
2. Aplicar y validar la migración activa en el proyecto Supabase de producción.
3. Probar RLS con dos usuarios distintos.
4. Configurar dominios/redirecciones de Supabase Auth.
5. Verificar restricciones y presupuesto de OpenAI.
6. Configurar Stripe en modo adecuado, price IDs y endpoint de webhook.
7. Revisar privacidad, consentimiento y tratamiento de datos de salud.
8. Confirmar que `NEXT_PUBLIC_APP_URL` usa HTTPS y el dominio definitivo.

## Comprobaciones posteriores

- Home, assessment, results, marketplace y fichas cargan.
- Registro, login, logout y cuenta funcionan.
- Assessment guarda localmente y, con sesión, en Supabase.
- OpenAI funciona o degrada a fallback.
- Checkout sin configurar responde de forma controlada.
- Webhook rechaza firmas inválidas.
- No se exponen secretos en el bundle ni en errores.

## Riesgos y pendientes

No hay tests automatizados, observabilidad, rate limiting ni CI en el repo. Stripe no procesa todavía eventos de negocio ni sincroniza suscripciones. La reconciliación de `supabase/schema.sql`, la validación remota de RLS y la revisión legal/sanitaria son previas a producción.

