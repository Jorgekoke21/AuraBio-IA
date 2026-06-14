# 14 · Roadmap

Este roadmap parte del código actual; no representa compromisos de fecha.

## Corto plazo

- Validar Supabase Auth, persistencia y RLS con dos usuarios reales.
- Proteger o retirar `/admin` hasta disponer de autorización por rol.
- Pulir dashboard/Mi plan, login, registro, cuenta y pricing.
- Revisar mobile, accesibilidad, errores y copy en español de España.
- Añadir tests del motor, reglas de seguridad y flujos críticos.
- Cerrar revisión de documentación y mantenerla en cada cambio.

## Medio plazo

- Implementar carrito persistente y checkout real por producto.
- Completar Stripe Checkout, webhooks, suscripciones y portal de cliente.
- Guardar el plan completo y ofrecer detalle/historial de evaluaciones.
- Persistir consentimientos y definir retención/borrado de datos.
- Añadir recuperación de contraseña y emails transaccionales.
- Crear gestión revisable de productos, suplementos y evidencia.
- Añadir observabilidad y límites de uso para APIs.

## Largo plazo

- Panel admin real con autorización y auditoría.
- CMS para productos, evidencia, contraindicaciones y copy.
- Analítica de producto respetuosa con privacidad.
- Personalización avanzada con control de versiones del motor.
- Auditoría legal, sanitaria, seguridad y RGPD.
- Aplicación móvil reutilizando `packages/core`.
- Evaluar backend separado solo si escala, seguridad u operación lo justifican.
