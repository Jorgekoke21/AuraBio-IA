# 01 · Visión general

## Qué es AuraBio AI

AuraBio AI es una plataforma web de **suplementación personalizada orientativa**. A partir de una evaluación guiada de 15 preguntas, un motor determinista de reglas y puntuación en TypeScript genera un plan de suplementos filtrado por **objetivo, evidencia científica graduada (A/B/C) y criterios de seguridad**. Una capa de IA (OpenAI) se usa únicamente para **redactar la explicación** del resultado, nunca para decidirlo; si la IA no está configurada o falla, existe un fallback local.

## Qué NO hace (límites innegociables)

- **No diagnostica** ninguna condición.
- **No sustituye** a un profesional sanitario.
- **No recomienda cambiar, reducir ni abandonar medicación.**
- **No promete curas ni resultados garantizados.**

Estos límites están codificados en el motor (`packages/core/src/recommendation-engine/safety-rules.ts`), en el prompt de IA y en el copy de toda la interfaz. Ver [11-medical-safety.md](./11-medical-safety.md).

## Público objetivo

Personas que quieren entender qué suplementos podrían encajar con sus objetivos y hábitos, con información honesta sobre evidencia y seguridad, sin marketing agresivo ni mensajes pseudo-clínicos.

## Flujo general del usuario

1. **Home (`/`)** — propuesta de valor premium, navegación por objetivo, catálogo destacado.
2. **Evaluación IA (`/assessment`)** — wizard de 15 preguntas con fases (Perfil, Objetivo, Hábitos, Seguridad, Contexto), pausas de seguridad en tiempo real y microcopy responsable.
3. **Plan (`/results`)** — "Tu plan orientativo AuraBio": afinidad global, alertas de seguridad, recomendaciones priorizadas, explicación (IA o local), hábitos base y siguientes pasos.
4. **Tienda (`/marketplace` y `/marketplace/[slug]`)** — catálogo con filtros por objetivo y evidencia, fichas de producto premium con galería, evidencia, seguridad, acordeones y relacionados.
5. **Cuenta (`/login`, `/register`, `/account`, `/dashboard`)** — con sesión Supabase, los resultados se persisten y el dashboard privado permite abrir cada análisis guardado.

## Estado del MVP

| Área | Estado |
| --- | --- |
| Home, marketplace, ficha, assessment, results | Rediseñados con sistema visual premium, build en verde |
| Motor de recomendación + reglas de seguridad | Funcional (TypeScript puro, sin dependencias externas) |
| Explicación IA + fallback local | Funcional (`/api/ai/explain`) |
| Persistencia | localStorage siempre; Supabase si hay sesión |
| Supabase Auth + RLS | Código y migración listos; **pendiente de validar contra un proyecto real** |
| Carrito / checkout | **No implementado** — el CTA actual es "Guardar en mi plan" (estado demo local) |
| Stripe | Rutas preparadas que devuelven `pendiente_configuracion` sin claves |
| Dashboard y auth | Zona privada funcional, navegación reactiva a sesión e historial detallado |
| Pricing y admin | Funcionales pero pendientes de polish visual |

Para detalle de limitaciones, ver [13-known-issues.md](./13-known-issues.md); para el plan, [14-roadmap.md](./14-roadmap.md).
