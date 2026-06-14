# 09 · Supabase

## Estado real

La app usa Supabase Auth y tres tablas descritas por la migración `supabase/migrations/20260605173500_user_assessments.sql`: `profiles`, `assessments` y `recommendation_results`.

`supabase/schema.sql` está sincronizado con esa migración como referencia legible. La fuente de aplicación y del historial de cambios sigue siendo la migración versionada; `schema.sql` no la sustituye.

## Clientes

- `packages/db/src/supabase/client.ts`: cliente singleton de navegador con URL y anon key. La sesión se mantiene en el almacenamiento gestionado por `supabase-js`.
- `packages/db/src/supabase/server.ts`: cliente sin persistencia de sesión y con `accessToken` opcional. No se usa actualmente en las rutas inspeccionadas.

Si faltan `NEXT_PUBLIC_SUPABASE_URL` o `NEXT_PUBLIC_SUPABASE_ANON_KEY`, ambos factories devuelven `null`. Auth y persistencia remota quedan desactivados; assessment y results conservan su modo local, pero `/dashboard` es una zona privada y requiere sesión.

El header obtiene el usuario con `supabase.auth.getUser()` y escucha cambios mediante `onAuthStateChange()`. El logout usa `signOut()`, actualiza el header y vuelve a `/`. `/login` y `/register` comprueban la sesión antes de mostrar sus formularios.

## Tablas activas

### `profiles`

`id` referencia `auth.users`, además de `email`, `full_name`, `created_at` y `updated_at`. Un trigger ejecuta `set_updated_at()` antes de cada actualización.

### `assessments`

Guarda `user_id`, las respuestas completas en `answers jsonb`, el perfil normalizado en `profile jsonb`, y fechas de finalización/creación.

### `recommendation_results`

Referencia al usuario y al assessment. Guarda el resultado completo en `result jsonb`, además de `risk_level`, `safety_flags` y `created_at`.

## Queries

`packages/db/src/queries/user.ts` implementa:

- `getCurrentUser`;
- `getProfile` y `upsertProfile`;
- `saveAssessment`;
- `saveRecommendationResult`;
- `getLatestRecommendationResult`;
- `getRecommendationHistory` (máximo 10);
- `getRecommendationResultById`, que lee el resultado por `id` y `user_id` y después su assessment por `assessment_id` y `user_id`; ambas lecturas usan `maybeSingle()`.

La ruta `/dashboard/results/[id]` muestra el JSON ya guardado y utiliza `assessment.profile` para reconstruir únicamente el radar visual. No recalcula recomendaciones, no llama a IA, no ejecuta el motor y no inserta registros.

No se guarda un carrito, pedidos, suscripciones, consentimientos ni un catálogo de productos en el flujo real actual. Los checkboxes de consentimiento del registro son UI y no persisten en una tabla.

## RLS

La migración activa habilita RLS en las tres tablas. Las políticas permiten a usuarios autenticados:

- leer, insertar y actualizar su propio perfil;
- leer e insertar sus propios assessments;
- leer e insertar sus propios resultados;
- insertar un resultado solo si el assessment pertenece al mismo usuario.

No hay service role key en la app. La anon key es pública y la protección depende de RLS y de la configuración real del Data API.

## Validación pendiente

El repositorio no confirma que la migración esté aplicada en un proyecto remoto. Antes de producción hay que probar registro, confirmación de correo, login, guardado, historial y aislamiento entre dos usuarios.
