# 06 · Flujo del assessment

## Piezas principales

- Ruta: `apps/web/src/app/assessment/page.tsx`.
- Componente: `packages/ui/src/assessment/assessment-chat.tsx`.
- Preguntas: `packages/core/src/data/assessment.ts`.
- Normalización: `packages/core/src/assessment/profile.ts`.
- Seguridad: `packages/core/src/recommendation-engine/safety-rules.ts`.

La ruta `/assessment` renderiza `AssessmentChat` sin el `AppShell` general. Usa cabecera y footer mínimos para mantener el foco en la evaluación.

## Preguntas y fases

Hay 15 preguntas de tipo `number`, `single` o `text`: edad, sexo, objetivo, actividad, sueño, estrés, dieta, restricciones, suplementos previos, medicación, síntomas digestivos, salud hormonal, hidratación, estado de ánimo y tratamientos médicos.

Las fases visuales son:

| Fase | Inicio |
| --- | --- |
| Perfil | Pregunta 1 |
| Objetivo | Pregunta 3 |
| Hábitos | Pregunta 4 |
| Seguridad | Pregunta 9 |
| Contexto | Pregunta 13 |

Las respuestas de opción avanzan al pulsarlas. Las respuestas de texto o número avanzan con `Continuar`. Hay una transición de 850 ms para mostrar feedback; no existe navegación hacia atrás ni reanudación de un assessment incompleto.

## Estado y seguridad

`AssessmentChat` conserva en memoria el paso, las respuestas, los estados de transición/envío y los errores. Los campos de texto ofrecen respuestas rápidas y normalizan vacíos a valores negativos conocidos.

Después de cada respuesta se ejecuta `detectRiskFlags`. Si aparece un flag nuevo de medicación, tratamiento, embarazo/lactancia, salud hormonal sensible o síntomas digestivos intensos, la UI muestra una “Pausa de seguridad”. Este aviso no detiene el flujo, pero anticipa que el resultado será conservador.

## Finalización

Al responder la pregunta 15:

1. Se muestra una pantalla de carga con los pasos “Revisando seguridad”, “Ordenando prioridades” y “Preparando recomendaciones”.
2. Se guardan las respuestas en `localStorage` con la clave `aurabio_assessment`.
3. `createAssessmentProfile` crea un perfil con `age`, `sex`, `mainGoal` y las respuestas completas.
4. Se hace `POST /api/ai/explain`.
5. Si la petición falla o no responde correctamente, el cliente ejecuta `generateRecommendation(profile)` sin OpenAI.
6. El resultado se guarda en `localStorage` como `aurabio_recommendation_result`.
7. Si existe un usuario Supabase, se crea primero el registro en `assessments` y después en `recommendation_results`.
8. Se redirige a `/results`.

Si falla el guardado o la persistencia remota dentro del bloque final, se muestra un error y un botón `Reintentar`. La persistencia Supabase no es una cola independiente: un error remoto puede impedir la redirección aunque el resultado local ya se haya escrito.

## Carga de `/results`

`ResultsDashboard` busca, por este orden:

1. El último `recommendation_results` de Supabase, si hay sesión.
2. `aurabio_recommendation_result` en `localStorage`.
3. Regeneración local desde `aurabio_assessment`.
4. Estado vacío con CTA para iniciar la evaluación.

## Diagrama

```text
Usuario responde
↓
Estado local del componente
↓
Perfil normalizado
↓
Reglas de seguridad
↓
Motor de recomendación
↓
Explicación OpenAI o fallback
↓
Guardado local y, con sesión, Supabase
↓
/results
```

