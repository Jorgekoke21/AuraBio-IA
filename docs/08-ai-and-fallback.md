# 08 · IA y fallback

## Responsabilidad

`packages/ai` solo redacta una explicación a partir de un resultado ya calculado por `@aurabio/core`. No elige suplementos, no cambia scores y no puede saltarse filtros de seguridad.

## Flujo

`POST /api/ai/explain`, en `apps/web/src/app/api/ai/explain/route.ts`:

1. Lee el perfil enviado por el cliente.
2. Valida la estructura con Zod.
3. Ejecuta `generateRecommendation`.
4. Inyecta `generateAiExplanation` como función de explicación.
5. Devuelve el `RecommendationResult` completo.

Una petición inválida devuelve HTTP 400. Los errores no controlados del motor o del handler no tienen una respuesta personalizada.

## OpenAI

`packages/ai/src/openai/client.ts` usa la Responses API con el modelo `gpt-4.1-mini` y salida JSON Schema estricta. La respuesta debe contener `summary`, `reasoning` y `disclaimer`; después se valida de nuevo con `recommendationExplanationSchema`.

El prompt de sistema exige español de España, tono prudente y prohíbe diagnóstico, cambios de medicación, estudios inventados, promesas y afirmaciones de curación.

## Fallback

`generateAiExplanation` usa `packages/ai/src/fallback/recommendation-explanation.ts` cuando:

- falta `OPENAI_API_KEY`;
- OpenAI lanza un error;
- la respuesta no cumple el JSON o el schema.

El fallback concatena el resumen del motor, una explicación prudente, los flags detectados y el disclaimer. El resultado marca `aiSource: "local"`. Además, si falla por completo `/api/ai/explain`, el assessment ejecuta el motor local en el navegador, también sin IA.

## Frontera de responsabilidad

La IA recibe únicamente resumen, flags, recomendaciones ya filtradas y disclaimer. Puede mejorar su redacción, pero no debe:

- añadir productos;
- modificar puntuaciones o evidencia;
- ocultar advertencias;
- diagnosticar o prescribir;
- sugerir cambios de medicación;
- inventar estudios, eficacia o seguridad.

Todo cambio de modelo, prompt, schema o datos enviados debe revisarse junto con [11-medical-safety.md](./11-medical-safety.md).

