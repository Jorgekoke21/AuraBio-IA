# AuraBio AI — Documentación visual y técnica

## 1. Resumen del proyecto

AuraBio AI es una plataforma health-tech que genera recomendaciones orientativas y personalizadas de suplementos a partir de un assessment guiado, reglas explícitas de seguridad, un sistema de puntuación y una capa de explicación con inteligencia artificial.

El producto está pensado para personas que quieren comprender qué suplementos podrían encajar con sus objetivos y hábitos sin recibir mensajes que simulen un diagnóstico médico. Su propuesta de valor combina:

- Recomendaciones personalizadas de suplementos.
- Un assessment guiado de 15 preguntas.
- Reglas de seguridad sanitaria que se ejecutan antes de la explicación comercial o generativa.
- Evidencia clasificada por niveles.
- Explicaciones generadas mediante OpenAI cuando está configurado.
- Un fallback local cuando OpenAI no está disponible.
- Marketplace con páginas individuales de producto.
- Persistencia local o mediante Supabase según exista una sesión autenticada.
- Base técnica para un modelo freemium/premium con Stripe.
- Arquitectura preparada para una futura aplicación móvil.

La IA generativa no sustituye al motor de reglas. Su función es explicar de forma clara el resultado calculado previamente por la lógica determinista de AuraBio AI.

## 2. Objetivo del MVP

El MVP busca validar el recorrido completo desde la captación del usuario hasta la presentación de recomendaciones orientativas.

### Funcionalidades implementadas

- Web pública con home, propuesta de valor, seguridad y llamadas a la acción.
- Assessment de 15 preguntas con progreso, respuestas rápidas y campos libres.
- Construcción de un perfil normalizado.
- Motor de scoring y recomendación en TypeScript.
- Detección de riesgo y flags sanitarios.
- API route para generar una explicación mediante OpenAI.
- Fallback local si OpenAI no está configurado o falla.
- Persistencia temporal en `localStorage`.
- Integración de Supabase Auth para email y contraseña.
- Queries para guardar perfiles, assessments y resultados.
- Results dashboard con recomendaciones, riesgo, flags y explicación.
- Dashboard de usuario con último resultado e historial básico.
- Marketplace y páginas de producto por `slug`.
- Integración inicial de Stripe Checkout con respuesta segura cuando no hay configuración.
- Páginas de privacidad y términos.
- Monorepo npm con paquetes compartidos.

### Funcionalidades preparadas pero pendientes de validación externa

- Aplicación de la migración en un proyecto Supabase real.
- Pruebas reales de registro, login, persistencia y logout contra Supabase.
- Verificación de RLS con dos usuarios reales.
- Checkout y suscripciones reales de Stripe.
- Confirmación de correo y recuperación de contraseña según configuración de Supabase Auth.
- Revisión legal definitiva de privacidad, consentimiento y tratamiento de datos de salud.

### Funcionalidades futuras

- Chatbot conversacional dedicado.
- Ruta `/api/chat`.
- Suscripciones freemium/premium completas.
- Personalización más avanzada del dashboard.
- Historial clínico-orientativo ampliado.
- App móvil en `apps/mobile`.
- Backend separado en `apps/api` si el volumen, la seguridad o la arquitectura lo requieren.
- Auditoría médica, legal y de protección de datos antes de producción.

## 3. Arquitectura general

AuraBio AI usa un monorepo npm para separar responsabilidades sin introducir servicios independientes antes de que sean necesarios.

No existe `apps/api` porque Next.js ya cubre las necesidades iniciales mediante Route Handlers dentro de `apps/web/src/app/api`. Esta decisión reduce complejidad operativa durante el MVP: no hay otro servidor que desplegar, autenticar, monitorizar o mantener.

La separación actual aporta:

- `apps/web`: experiencia Next.js y endpoints HTTP del MVP.
- `packages/ui`: interfaz reutilizable e independiente de las páginas.
- `packages/core`: lógica de negocio pura y compartible.
- `packages/ai`: integración generativa aislada de la UI y del scoring.
- `packages/db`: acceso a Supabase, queries y tipos.
- `supabase`: infraestructura SQL versionada.

Esta estructura permite añadir `apps/mobile` reutilizando `core`, `ai`, `db` y parte de los conceptos de UI. También permite crear `apps/api` más adelante sin mover de nuevo la lógica de negocio.

```txt
aurabio-ai/
  apps/
    web/
      src/
        app/
          api/
          assessment/
          dashboard/
          marketplace/
          results/
        lib/
      public/
      next.config.ts
      postcss.config.mjs
      package.json
      tsconfig.json

  packages/
    ui/
      src/
    core/
      src/
    ai/
      src/
    db/
      src/

  supabase/
    migrations/
    schema.sql

  package.json
  package-lock.json
  tsconfig.json
  .env.example
```

Los componentes no viven en `apps/web/src/components`; se centralizan en `packages/ui/src`.

## 4. Descripción de cada paquete

### apps/web

Contiene la aplicación Next.js principal:

- Rutas App Router.
- Páginas públicas y privadas.
- Route Handlers.
- Layout raíz.
- CSS global y configuración de Tailwind v4.
- Configuración PostCSS.
- Configuración de Next y transpilación de paquetes internos.
- Configuración específica de Stripe.
- Integración con `@aurabio/ui`, `@aurabio/core`, `@aurabio/ai` y `@aurabio/db`.

Rutas principales:

- `/`
- `/assessment`
- `/results`
- `/dashboard`
- `/marketplace`
- `/marketplace/[slug]`
- `/pricing`
- `/login`
- `/register`
- `/account`
- `/privacy`
- `/terms`
- `/api/ai/explain`
- `/api/stripe/checkout`
- `/api/webhooks/stripe`

### packages/ui

Contiene componentes visuales reutilizables:

- `AssessmentChat`.
- `ResultsDashboard`.
- `RecommendationCard`.
- Formularios de login y registro.
- Panel de cuenta y logout.
- Dashboard de usuario.
- Header, footer y navegación móvil.
- Cards y botones base.
- Badges.
- Componentes legales y disclaimers.
- Cards y acciones de marketplace.

Los componentes pueden importar tipos y datos de `@aurabio/core`, y queries de `@aurabio/db`, pero no deben contener reglas médicas duplicadas.

### packages/core

Contiene la lógica de negocio compartida:

- Tipos del dominio.
- Tipos de assessment, perfil, producto, suplemento y resultado.
- Preguntas del assessment.
- Datos de productos.
- Base de suplementos.
- Normalización del perfil.
- Motor de recomendación.
- Scoring.
- Reglas y filtros de seguridad.
- Cálculo de `riskLevel`.
- Generación de flags sanitarios.
- Resultado local cuando no se inyecta una explicación IA.

`packages/core` debe permanecer reutilizable por web, móvil, jobs o un backend futuro.

### packages/ai

Contiene la integración con IA:

- Prompt de explicación de recomendaciones.
- Cliente OpenAI.
- Esquema Zod para validar la respuesta.
- Fallback local.
- Reglas de redacción prudente.
- Restricciones contra diagnóstico, curación, cambios de medicación o afirmaciones clínicas inventadas.

La IA explica un resultado existente. No sustituye las reglas, el scoring ni los filtros de seguridad.

### packages/db

Contiene la capa de datos:

- `createBrowserClient`.
- `createServerClient`.
- Tipos de base de datos.
- `getCurrentUser`.
- `getProfile`.
- `upsertProfile`.
- `saveAssessment`.
- `saveRecommendationResult`.
- `getLatestRecommendationResult`.
- `getRecommendationHistory`.

El cliente web usa la anon key de Supabase y depende de RLS. La aplicación no utiliza la service role key.

### supabase

Contiene:

- Migraciones SQL.
- Definición de tablas.
- Índices.
- Trigger de actualización de perfiles.
- Activación de Row Level Security.
- Políticas de lectura, inserción y actualización.

La migración principal actual es:

```txt
supabase/migrations/20260605173500_user_assessments.sql
```

## 5. Flujo funcional completo del usuario

1. El usuario entra en `/`.
2. Pulsa el CTA para iniciar la evaluación.
3. Navega a `/assessment`.
4. Completa las 15 preguntas de forma secuencial.
5. `createAssessmentProfile` transforma las respuestas en un perfil normalizado.
6. El cliente envía el perfil a `/api/ai/explain`.
7. El motor de `@aurabio/core` calcula recomendaciones, riesgo y flags.
8. `@aurabio/ai` intenta generar una explicación con OpenAI.
9. Si OpenAI no está configurado o falla, se utiliza el fallback local.
10. El resultado y las respuestas se guardan en `localStorage`.
11. Si hay una sesión autenticada, también se intenta guardar el assessment y el resultado en Supabase.
12. El usuario es redirigido a `/results`.
13. `/results` intenta cargar primero el último resultado remoto del usuario autenticado.
14. Si no hay sesión o resultado remoto, utiliza `localStorage`.
15. `/dashboard` muestra el último resultado y un historial básico.
16. `/marketplace` presenta los productos.
17. `/marketplace/[slug]` muestra la información individual de cada producto.

## 6. Flujo del assessment

Las 15 preguntas obligatorias son:

1. Edad.
2. Sexo.
3. Objetivo principal.
4. Nivel de actividad física.
5. Calidad del sueño.
6. Estrés percibido.
7. Alimentación actual.
8. Restricciones alimentarias.
9. Uso previo de suplementos.
10. Medicación actual.
11. Síntomas digestivos.
12. Salud hormonal.
13. Estado de hidratación.
14. Estado de ánimo general.
15. Uso actual de otros tratamientos médicos.

El componente `AssessmentChat` mantiene:

- El índice de la pregunta actual.
- Las respuestas ya completadas.
- El estado de envío.
- Errores de generación o persistencia.
- El estado aproximado de sesión.

El progreso se calcula sobre el número real de preguntas y se muestra como `Paso X de 15`.

Las preguntas cerradas ofrecen opciones clicables. Los campos como restricciones, suplementos previos, medicación y tratamientos permiten texto y respuestas rápidas. Las respuestas negativas se normalizan para evitar falsos positivos como interpretar “No tomo medicación” como medicación activa.

Los campos sensibles afectan a las reglas de seguridad:

- Medicación activa.
- Tratamientos médicos.
- Embarazo o lactancia.
- Salud hormonal sensible.
- Síntomas digestivos intensos.

Los disclaimers se mantienen visibles durante el assessment. Si no hay sesión, aparece un CTA suave para crear una cuenta y conservar el historial.

Datos locales:

```txt
aurabio_assessment
aurabio_recommendation_result
```

Con sesión autenticada se intenta guardar:

- Respuestas y perfil normalizado en `assessments`.
- Resultado, riesgo y flags en `recommendation_results`.

## 7. Motor de recomendación

El MVP utiliza un motor híbrido. No debe describirse como un modelo clínico propio entrenado, porque actualmente combina reglas TypeScript, datos estructurados, scoring y una API generativa para explicar resultados.

La secuencia es:

1. Normalizar el perfil.
2. Identificar el objetivo principal.
3. Detectar flags de seguridad.
4. Calcular el nivel de riesgo.
5. Excluir suplementos no permitidos por las reglas.
6. Calcular la puntuación de cada suplemento.
7. Ordenar y limitar las recomendaciones.
8. Generar el resumen.
9. Solicitar una explicación IA o usar fallback.

### `generateRecommendation`

`generateRecommendation` recibe un `AssessmentProfile` y una función opcional de explicación. Devuelve:

- Resumen.
- Resumen de perfil.
- Objetivo principal.
- Nivel de riesgo.
- Flags de seguridad.
- Recomendaciones ordenadas.
- Hábitos base.
- Explicación IA o local.
- Disclaimer.

### Perfil normalizado

`createAssessmentProfile` extrae edad, sexo, objetivo y respuestas en un formato consistente. La normalización evita que los componentes visuales tengan que interpretar el dominio médico.

### `riskLevel`

Los valores posibles son:

- `bajo`
- `moderado`
- `alto`

### `safetyFlags`

Las reglas pueden producir flags como:

- `medicacion_actual`
- `tratamientos_medicos`
- `digestivo_intenso`
- `hormonal_sensible`
- `embarazo_lactancia`
- `consulta_recomendada`

### Productos recomendados

Cada recomendación contiene suplemento, puntuación, evidencia, motivo y advertencia opcional. Las reglas de seguridad tienen prioridad sobre el interés comercial.

### Fallback local

Si no hay OpenAI o la petición falla, el sistema conserva un resultado funcional y prudente. El fallback no debe afirmar que ha realizado un diagnóstico.

## 8. Seguridad sanitaria y límites clínicos

AuraBio AI:

- No da diagnósticos.
- No sustituye la consulta médica.
- No recomienda cambiar o abandonar medicación.
- No promete curación.
- No trata patologías.
- No debe inventar evidencia.
- No debe ocultar señales de riesgo para favorecer una venta.

Ante medicación, embarazo/lactancia, tratamientos médicos o síntomas relevantes, debe aparecer una recomendación clara de consulta con un profesional sanitario.

### Niveles de riesgo

- **Bajo:** no se han identificado alertas relevantes en las respuestas.
- **Moderado:** existen factores que requieren prudencia, como medicación u otras señales.
- **Alto:** aparecen situaciones como embarazo/lactancia o tratamiento médico activo.

### Flags habituales

- `medicacion_actual`
- `tratamientos_medicos`
- `embarazo_lactancia`
- `consulta_recomendada`

Los disclaimers deben permanecer visibles en:

- Assessment.
- Results.
- Fichas de producto.
- Registro y consentimientos.
- Páginas legales.
- Superficies del dashboard cuando se presenten recomendaciones sanitarias.

## 9. Persistencia y Supabase

La integración está diseñada para:

- Registro por email y contraseña.
- Login.
- Logout.
- Pantalla de cuenta.
- Guardado y actualización del perfil.
- Guardado de assessments.
- Guardado de recommendation results.
- Consulta del último resultado.
- Consulta de historial básico.

### Tablas

#### `profiles`

- `id`
- `email`
- `full_name`
- `created_at`
- `updated_at`

#### `assessments`

- `id`
- `user_id`
- `answers`
- `profile`
- `completed_at`
- `created_at`

#### `recommendation_results`

- `id`
- `user_id`
- `assessment_id`
- `result`
- `risk_level`
- `safety_flags`
- `created_at`

### Row Level Security

Las políticas declaran que:

- Cada usuario puede leer su propio perfil.
- Cada usuario puede insertar su propio perfil.
- Cada usuario puede actualizar su propio perfil.
- Cada usuario puede leer e insertar sus assessments.
- Cada usuario puede leer e insertar sus resultados.
- Un resultado solo puede referenciar un assessment del mismo usuario.

La aplicación usa la anon key con RLS. `SUPABASE_SERVICE_ROLE_KEY` no debe configurarse ni utilizarse en componentes cliente o en la app web.

La migración existe en el repositorio, pero su aplicación y las pruebas con usuarios A/B deben verificarse contra un proyecto Supabase real antes de producción.

## 10. Variables de entorno

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_APP_URL=http://localhost:3000
STRIPE_PRO_PRICE_ID=
STRIPE_PREMIUM_PRICE_ID=
```

### Variables públicas

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_APP_URL`

Las variables `NEXT_PUBLIC_*` pueden incluirse en el bundle del navegador. La anon key de Supabase está diseñada para utilizarse con RLS correctamente configurado.

### Variables privadas

- `OPENAI_API_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- IDs de precio cuando se decida mantenerlos únicamente en servidor.

Las claves privadas no deben importarse desde componentes cliente ni recibir el prefijo `NEXT_PUBLIC_`.

`.env.local` debe estar en la raíz del monorepo. `apps/web/next.config.ts` usa `@next/env` para cargar la configuración desde esa raíz.

No debe añadirse `SUPABASE_SERVICE_ROLE_KEY` a la app.

## 11. API routes

### `/api/ai/explain`

Recibe un perfil con respuestas del assessment, valida la petición con Zod y llama a `generateRecommendation`.

Devuelve:

- Resumen.
- Perfil.
- Recomendaciones.
- `riskLevel`.
- Flags.
- Hábitos.
- Explicación IA o fallback local.
- Disclaimer.

OpenAI se ejecuta en servidor. La clave no llega al navegador.

### `/api/stripe/checkout`

Está preparada para crear una sesión de Stripe Checkout en modo suscripción. Si faltan `STRIPE_SECRET_KEY` o el price ID, devuelve un estado de configuración pendiente en lugar de romper la aplicación.

La monetización real, webhooks completos, sincronización de suscripciones y control de acceso premium siguen pendientes.

### `/api/webhooks/stripe`

Valida la firma del webhook cuando Stripe y el secreto correspondiente están configurados. Todavía necesita ampliarse para procesar eventos de negocio.

### Chatbot futuro

Actualmente no existe `/api/chat`. La explicación de recomendaciones no equivale todavía a un chatbot conversacional completo.

## 12. Marketplace

Los datos de productos viven en `packages/core/src/data/products.ts`.

El marketplace incluye:

- Grid responsive de productos.
- Cards con nombre, precio, descripción y evidencia.
- Categorías visuales.
- CTA “Ver detalles”.
- CTA de carrito local de ejemplo.
- Rutas individuales `/marketplace/[slug]`.
- `notFound()` para slugs inexistentes.

Los botones de filtros se presentan en la UI, pero el filtrado interactivo completo debe considerarse una mejora pendiente si no existe estado de filtro asociado.

La relación futura incluye:

- Priorizar productos vinculados a recomendaciones.
- Carrito persistente.
- Stripe Checkout por producto o plan.
- Control de stock, variantes y pedidos.

## 13. Dashboard

El dashboard funciona en dos modos:

### Modo local

- No existe sesión.
- Se intenta leer el último resultado de `localStorage`.
- Se muestra un CTA para iniciar sesión.
- El usuario puede iniciar una nueva evaluación.

### Modo usuario

- Existe sesión Supabase.
- Se consulta el último recommendation result.
- Se carga historial básico.
- Se muestran objetivo principal, riesgo y fecha.

Incluye:

- Cards de resumen.
- Último resultado.
- Objetivo principal.
- Nivel de riesgo.
- Fecha.
- Historial.
- CTA a nueva evaluación.
- CTA al marketplace.

## 14. Sistema visual y frontend

AuraBio AI utiliza un lenguaje visual de health-tech clínico y premium:

- Minimalismo clínico.
- Fondos claros y suaves.
- Alto contraste en títulos y acciones principales.
- Verde oscuro como color de confianza y salud.
- Azul científico para información, IA y tecnología.
- Verde vivo para estados positivos.
- Amarillo suave para evidencia o advertencias moderadas.
- Espaciado amplio.
- Cards con bordes sutiles.
- Radios contenidos, normalmente de tamaño medio.
- Pocos efectos decorativos.
- Sombras limitadas o inexistentes.
- Iconografía científica y funcional mediante Lucide.
- Jerarquía tipográfica clara.
- Disclaimers visibles, integrados y legibles.

La UI evita una apariencia de “landing genérica de IA”. La confianza se construye mediante estructura, claridad, lenguaje prudente y superficies ordenadas.

## 15. Design tokens

Los tokens están definidos en `apps/web/src/app/globals.css`.

### Colores

- `primary`: verde oscuro principal.
- `primary-container`: variante para fondos y acciones.
- `primary-fixed`: fondo verde claro.
- `surface`: superficie base.
- `clinical-white`: blanco clínico.
- `surface-muted`: fondo secundario suave.
- `surface-container`: fondo estructural.
- `secondary`: azul de acción secundaria.
- `science-blue`: azul científico.
- `leaf-green`: verde de éxito.
- `outline`: borde fuerte.
- `outline-variant`: borde sutil.
- `on-surface`: texto principal.
- `on-surface-variant`: texto secundario.
- `error`: errores y alertas relevantes.
- `accent-gold`: evidencia o acento amarillo.

### Tipografías

- **Manrope:** titulares y elementos display mediante `font-display`.
- **Inter:** cuerpo, labels, formularios y navegación mediante `font-sans`.

Las fuentes se cargan con `next/font/google` en el layout raíz.

### Layout

- `.container-grid` limita el ancho a `1280px`.
- En móvil deja márgenes laterales de `16px`.
- Desde tablet aumenta los márgenes laterales.
- Las páginas usan grids responsive.
- Las cards se apilan en móvil.
- Los botones tienen variantes principal, secundaria, ghost y azul.

## 16. Tailwind v4 y monorepo

El proyecto usa Tailwind CSS v4 con PostCSS. No existe `tailwind.config.ts`; la configuración del tema y las fuentes se realiza en:

```txt
apps/web/src/app/globals.css
```

La sintaxis base es:

```css
@import "tailwindcss";
```

En un monorepo, Tailwind debe conocer explícitamente los archivos externos a la app. La configuración real actual es:

```css
/*
  Tailwind v4 monorepo sources.
  Required so Tailwind detects classes used by shared packages,
  especially @aurabio/ui components.
*/
@source "../**/*.{js,ts,jsx,tsx,mdx}";
@source "../../../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}";
@source "../../../../packages/core/src/**/*.{js,ts,jsx,tsx,mdx}";
```

Estas rutas son relativas a `apps/web/src/app/globals.css`.

No deben eliminarse. Si Tailwind deja de escanear `packages/ui`, pueden desaparecer del CSS generado clases que solo existen en componentes compartidos. Los síntomas son:

- Header desalineado.
- Navegación móvil visible en escritorio.
- Cards sin estilos.
- Grids rotos.
- Botones sin altura o padding.
- Marketplace descolocado.
- Assessment sin el layout lateral o centrado.
- Responsive degradado.

PostCSS está en:

```txt
apps/web/postcss.config.mjs
```

Next transpila los paquetes internos mediante:

```ts
transpilePackages: [
  "@aurabio/ai",
  "@aurabio/core",
  "@aurabio/db",
  "@aurabio/ui",
];
```

## 17. Layout y navegación

### Header desktop

- Marca a la izquierda.
- Navegación horizontal en el centro.
- Acciones de login y assessment a la derecha.
- Se muestra desde el breakpoint `md`.

### Navegación móvil

- Header simplificado.
- CTA visible a evaluación.
- Bottom navigation fija con Inicio, Test, Shop y Perfil.
- La bottom navigation se oculta desde `md`.

### Navegación del assessment

- Header compacto en móvil.
- Navegación específica del flujo.
- Sidebar en escritorio.
- Accesos a Inicio, Panel, Protocolo, Tienda, Plan y Marketplace.

Convenciones:

- Usar `next/link` para navegación.
- Usar botones para acciones como enviar, guardar, añadir o confirmar.
- No usar `href="#"`.
- No usar un botón visual sin una acción real.

Rutas principales:

- Inicio.
- Evaluación.
- Panel.
- Tienda/Marketplace.
- Planes.
- Perfil/Cuenta.

## 18. Páginas principales a nivel visual

### Home `/`

- Header y navegación principal.
- Hero de dos columnas en desktop.
- Propuesta de valor.
- CTA a evaluación.
- CTA a evidencia.
- Visualización simulada del plan.
- Bloques sobre IA, evidencia y seguridad.
- Explicación de cómo funciona.
- Bloque de marketplace y disclaimer.

### Assessment `/assessment`

- Flujo de pregunta única.
- Diseño tipo chat/card.
- Sidebar en escritorio.
- Navegación compacta en móvil.
- Barra de progreso.
- `Paso X de 15`.
- Opciones clicables o campo libre.
- Estado de envío.
- Disclaimer sanitario persistente.
- CTA de registro para usuarios sin sesión.

### Results `/results`

- Resumen del perfil.
- Objetivo principal.
- Nivel de riesgo.
- Flags de seguridad.
- Recomendaciones ordenadas.
- Puntuación y evidencia.
- Explicación IA o fallback local.
- Hábitos base.
- Links a productos.
- Empty state sin assessment.

### Marketplace `/marketplace`

- Introducción.
- Filtros visuales.
- Grid de tres columnas en desktop.
- Cards con precio, descripción, objetivo y evidencia.
- Botón “Ver detalles”.
- Acción de carrito de ejemplo.

### Product detail `/marketplace/[slug]`

- Nombre y precio.
- Evidencia.
- Objetivos.
- Beneficios.
- Advertencias.
- Contraindicaciones.
- Interacciones.
- CTA de carrito.
- Disclaimer.
- Retorno al marketplace.

### Dashboard `/dashboard`

- Estado de sesión o modo local.
- Cards de resumen.
- Objetivo principal.
- Nivel de riesgo.
- Fecha.
- Historial.
- CTA a nueva evaluación.
- CTA al marketplace.

### Login, Register y Account

- Cards centradas o layouts de dos columnas.
- Formularios claros.
- Estados de carga.
- Mensajes de error.
- Feedback de confirmación.
- Acceso a login/registro.
- Actualización de perfil.
- Logout.

## 19. Responsive

El diseño es mobile-first.

### Desktop

- Hero de dos columnas.
- Navegación horizontal.
- Sidebar del assessment.
- Grids de tres o cuatro columnas.
- Dashboard amplio.

### Tablet

- Grids intermedios de dos columnas.
- Menor separación horizontal.
- Tipografía y cards adaptadas.

### Mobile

- Cards en una columna.
- CTA apilados cuando es necesario.
- Bottom navigation.
- Header simplificado.
- Assessment sin sidebar.
- Inputs y botones de ancho útil.

Debe revisarse regularmente en:

- Escritorio grande.
- Portátil.
- Tablet vertical y horizontal.
- Móvil estrecho y móvil estándar.

## 20. Accesibilidad y UX

Principios:

- Contraste suficiente.
- Textos y acciones comprensibles.
- Estados de error cercanos al formulario.
- No comunicar riesgo únicamente mediante color.
- Inputs con propósito claro y `autocomplete` cuando corresponde.
- Botones deshabilitados durante envíos.
- Microcopy empático y prudente.
- Disclaimers visibles.
- Iconos acompañados de texto cuando representan acciones relevantes.
- No saturar al usuario con información médica.
- Evitar lenguaje alarmista.
- Mantener foco visible y navegación por teclado.

Como mejora futura, los formularios deberían reforzarse con elementos `<label>` explícitos y una auditoría completa con herramientas de accesibilidad.

## 21. Estados de carga, error y vacío

El producto contempla:

- Loading al preparar resultados.
- Loading al cargar dashboard o cuenta.
- Botones con spinner durante login, registro o guardado.
- Empty state en `/results` si no hay assessment.
- Empty state en dashboard sin historial.
- Error claro cuando Supabase no está configurado.
- Error de autenticación devuelto por Supabase.
- Mensaje de fallo de persistencia/RLS.
- Fallback local si OpenAI no responde.
- Respuesta de configuración pendiente si Stripe no está configurado.
- Modo local cuando el usuario no ha iniciado sesión.

## 22. Convenciones de desarrollo

- No incluir lógica médica directamente en componentes.
- No incluir lógica OpenAI en la UI.
- No duplicar tipos del dominio.
- Usar `@aurabio/core` para negocio.
- Usar `@aurabio/ui` para componentes.
- Usar `@aurabio/ai` para IA.
- Usar `@aurabio/db` para Supabase.
- Mantener `npm run build` pasando.
- No usar service role en cliente.
- No añadir `SUPABASE_SERVICE_ROLE_KEY` a la app.
- No eliminar los `@source` de Tailwind.
- No añadir `href="#"`.
- No crear `apps/api` sin necesidad real.
- Mantener las API routes actuales en `apps/web`.
- Mantener los cambios limitados al paquete responsable.
- Priorizar reglas de seguridad sobre recomendaciones comerciales.

## 23. Scripts y validación

Instalar dependencias:

```bash
npm install
```

Iniciar desarrollo:

```bash
npm run dev
```

Crear build de producción:

```bash
npm run build
```

Los scripts raíz delegan en el workspace `@aurabio/web`. El build debe pasar después de cualquier cambio importante en:

- Rutas.
- Tipos.
- Paquetes internos.
- Tailwind.
- Supabase.
- OpenAI.
- Stripe.

## 24. Roadmap recomendado

### Fase 1 — Estabilidad visual

- Validar Tailwind después del monorepo.
- Revisar layout.
- Revisar responsive.
- Automatizar screenshots o pruebas visuales.

### Fase 2 — Supabase real

- Configurar proyecto.
- Crear `.env.local` en la raíz.
- Aplicar migraciones.
- Probar Auth.
- Probar persistencia.
- Probar RLS con usuario A/B.

### Fase 3 — Dashboard e historial

- Detalle de cada assessment.
- Comparación histórica.
- Filtros.
- Eliminación/exportación de datos.

### Fase 4 — Freemium/premium

- Definir límites gratuitos.
- Definir capacidades premium.
- Control de acceso por plan.

### Fase 5 — Stripe

- Checkout real.
- Suscripciones.
- Portal de cliente.
- Webhooks y sincronización de estado.

### Fase 6 — Chatbot IA

- Conversación persistente.
- Contexto del usuario.
- `/api/chat`.
- Moderación y validación estructurada.
- Límites médicos reforzados.

### Fase 7 — App móvil

- Crear `apps/mobile`.
- Reutilizar tipos y core.
- Definir autenticación móvil.
- Diseñar navegación nativa.

### Fase 8 — Legal y seguridad

- Auditoría legal.
- Privacidad y RGPD.
- Consentimiento de datos de salud.
- Revisión sanitaria.
- Threat modeling.
- Retención y borrado de datos.

## 25. Checklist de mantenimiento

Antes de subir a producción:

- [ ] `npm run build` pasa.
- [ ] Las rutas principales cargan.
- [ ] No hay `href="#"`.
- [ ] Tailwind escanea `packages/ui`.
- [ ] Los `@source` siguen presentes.
- [ ] `.env.local` no se sube al repositorio.
- [ ] Las claves privadas no usan `NEXT_PUBLIC_`.
- [ ] No se expone la service role key.
- [ ] La migración Supabase está aplicada.
- [ ] RLS está activo.
- [ ] Usuario A no accede a datos de usuario B.
- [ ] Un resultado no puede usar el assessment de otro usuario.
- [ ] El assessment guarda respuestas y resultado.
- [ ] Results carga los datos correctos.
- [ ] Dashboard muestra el historial esperado.
- [ ] Los disclaimers son visibles.
- [ ] OpenAI tiene fallback.
- [ ] Stripe está configurado o devuelve fallback controlado.
- [ ] Login, registro, cuenta y logout funcionan.
- [ ] Los estados vacíos son comprensibles.
- [ ] Los errores no exponen secretos.
- [ ] El responsive se ha revisado en desktop, portátil, tablet y móvil.
- [ ] Se ha realizado una revisión visual después de cambios en Tailwind o `packages/ui`.
