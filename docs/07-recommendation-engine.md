# 07 · Motor de recomendación

El motor vive en `packages/core/src/recommendation-engine/` y es TypeScript determinista. No es un modelo clínico ni una IA.

## Archivos

| Archivo | Responsabilidad |
| --- | --- |
| `supplement-database.ts` | Catálogo de 14 suplementos, evidencia, objetivos, advertencias e interacciones |
| `scoring.ts` | `getMainGoal`, `scoreSupplement` y `reasonFor` |
| `safety-rules.ts` | Flags, riesgo, exclusiones y advertencias |
| `generate-recommendation.ts` | Orquestación y construcción de `RecommendationResult` |
| `types.ts` | Reexportación de tipos de dominio |

Los ocho productos comerciales de `packages/core/src/data/products.ts` son un catálogo distinto, enlazado al suplemento mediante `supplementSlug`.

## Entrada y salida

`generateRecommendation(profile, options?)` recibe un `AssessmentProfile`. Puede recibir una función opcional que redacte la explicación. Devuelve `RecommendationResult` con resumen, perfil, objetivo, riesgo, flags, recomendaciones, hábitos, explicación, fuente de explicación y disclaimer.

## Secuencia

1. `getMainGoal` toma `main_goal`; si no es válido, usa `bienestar`.
2. `detectRiskFlags` detecta medicación, tratamientos, digestivo intenso, contexto hormonal y embarazo/lactancia. Añade `consulta_recomendada` cuando existe cualquier alerta.
3. `getRiskLevel` devuelve `alto` para embarazo/lactancia o tratamiento médico, `moderado` para cualquier otro flag y `bajo` sin flags.
4. `isSupplementAllowed` excluye opciones concretas antes del scoring:
   - Embarazo/lactancia: ashwagandha, melatonina y NMN + resveratrol.
   - Salud hormonal sensible: ashwagandha.
   - Síntomas digestivos intensos: probióticos.
5. `scoreSupplement` parte de 55 si el suplemento coincide con el objetivo y de 18 si no. Ajusta sueño, estrés, actividad, dieta vegetal, hidratación y nivel de evidencia.
6. La puntuación se limita a 0-100.
7. Se conservan resultados con `score >= 50`, se ordenan de mayor a menor y se limitan a cinco.
8. `reasonFor` explica el encaje básico y `warningFor` añade prudencia médica cuando corresponde.

## Evidencia A/B/C

- **A:** evidencia sólida; suma 8 puntos.
- **B:** evidencia moderada; no altera el score por sí sola.
- **C:** evidencia emergente; resta 8 puntos.

Las definiciones editoriales están en `packages/core/src/data/evidence.ts`. El nivel no convierte una recomendación en tratamiento ni garantiza un resultado.

## Límites de cambio

No modificar sin revisión explícita:

- pesos, umbral de 50 o límite de cinco;
- catálogo de suplementos;
- detección de flags o niveles de riesgo;
- exclusiones, contraindicaciones, interacciones o advertencias;
- textos que puedan interpretarse como diagnóstico o pauta médica.

El motor no diagnostica, no promete curas, no sustituye criterio médico y no recomienda iniciar, retirar o cambiar medicación.

