# 13 · Limitaciones conocidas

## Pendiente funcional

- No hay carrito, pedidos ni checkout de productos.
- “Guardar en mi plan” solo mantiene estado React temporal; no persiste al recargar.
- Stripe Checkout solo crea una suscripción Pro; todos los CTAs de pricing apuntan a la misma ruta.
- El webhook valida la firma, pero no procesa eventos de negocio.
- No existe recuperación de contraseña.
- Los consentimientos del registro no se persisten.

## Pendiente visual

- Cuenta, pricing y admin mantienen una presentación más básica que home, assessment, results, marketplace y dashboard.
- Falta una revisión responsive y de accesibilidad final en todos los breakpoints.

## Limitación MVP

- Scoring, catálogo, productos y evidencia están codificados en TypeScript.
- No hay tests automatizados ni script de typecheck independiente.
- El historial remoto se limita a diez resultados.
- El modo local depende de dos claves de `localStorage` sin versionado.

## Riesgo técnico

- Un fallo de persistencia Supabase al finalizar puede bloquear la redirección aunque exista resultado local.
- `/api/ai/explain` no implementa respuesta de error personalizada para fallos inesperados.
- No hay rate limiting en las rutas de OpenAI o Stripe.
- El servidor de Supabase definido en `packages/db` no se usa en los flujos actuales.
- La protección de rutas privadas se resuelve en cliente porque la sesión actual no está integrada con cookies SSR; puede aparecer brevemente un estado de carga antes de redirigir.

## Seguridad y compliance

- Supabase y RLS no constan como validados contra un proyecto real.
- `/admin` es una demo pública sin protección de rol y con cifras hardcodeadas.
- Falta auditoría legal, sanitaria y RGPD para datos relacionados con salud.
- Los textos legales son de producto MVP y requieren revisión profesional.

## Integraciones pendientes

- Supabase remoto, confirmación de correo y políticas reales.
- Stripe: planes, portal, webhooks, estado de suscripción y control de acceso.
- Emails transaccionales, analítica y observabilidad.
