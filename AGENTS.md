<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AuraBio AI

## Reglas de dominio

- Mantén español de España en interfaz y documentación.
- No cambies scoring, umbrales, top N, flags, niveles de riesgo, contraindicaciones ni reglas médicas sin permiso y revisión explícita.
- No cambies modelo, prompt, schema o fallback de IA sin revisar `docs/11-medical-safety.md`.
- No inventes claims, evidencia, estudios, reviews, estrellas, testimonios, descuentos o resultados.
- No uses “Añadir al carrito” hasta que existan carrito y checkout reales. El estado actual solo permite “Guardar en mi plan”.
- No modifiques `supabase/schema.sql` ni `supabase/migrations/` sin permiso.

## Arquitectura y validación

- Respeta el monorepo: web en `apps/web`; UI en `packages/ui`; negocio en `packages/core`; IA en `packages/ai`; datos en `packages/db`.
- No dupliques lógica médica en componentes.
- Mantén las claves privadas fuera de `NEXT_PUBLIC_*` y no añadas una service role key a la web.
- Actualiza la documentación cuando cambie un contrato, ruta, variable o flujo.
- Ejecuta `npm run lint` y `npm run build` antes de cerrar cambios de código.
- Si `node_modules/next/dist/docs/` no existe en la instalación, declara la limitación y verifica contra los archivos/versiones disponibles antes de asumir APIs.
