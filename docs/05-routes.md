# 05 · Rutas

Todas las páginas viven en `apps/web/src/app/` y los componentes en `packages/ui/src/`.

## Páginas

| Ruta | Función | Estado | Datos | Componentes principales |
| --- | --- | --- | --- | --- |
| `/` | Home premium: hero editorial (imágenes `/images/hero-aura-desktop.webp` y `/images/hero-aura-mobile.webp` + texto HTML), franja de confianza, objetivos, cómo funciona, carrusel de productos, rutina, límites | Rediseñada | `products`, `goalLabels`, `home-routine` (core) | `AppShell`, `StatsStrip`, `GoalNavigator`, `HowItWorks`, `ProductCarousel`, `DailyRoutine`, `WhatWeDontDo` |
| `/assessment` | Evaluación guiada de 15 preguntas (focused, sin navegación interna) | Rediseñada | `assessmentQuestions` (core); guarda en localStorage + Supabase | `AssessmentChat` |
| `/results` | "Tu plan orientativo AuraBio": resumen, afinidad, alertas, recomendaciones, explicación, hábitos, siguientes pasos | Rediseñada | localStorage / Supabase / regeneración fallback | `ResultsDashboard`, `ResultExperience`, `RecommendationCard` |
| `/marketplace` | Tienda: hero de colección, franja de confianza, recomendados, bloque de ayuda, catálogo con filtros (objetivo + evidencia) | Rediseñada | `products` (core), resultado en localStorage para recomendados | `MarketplaceCatalog`, `ProductCard`, `ProductVisual` |
| `/marketplace/[slug]` | Ficha de producto: galería, panel de compra sticky, evidencia, rutina, acordeones, relacionados, barra de conversión | Rediseñada (SSG, `generateStaticParams` con los 8 slugs; `notFound()` si no existe) | `products`, `evidenceLevelDefinitions` (core) | `ProductGallery`, `ProductPurchasePanel`, `ProductBuyBar`, `ProductAccordions`, `RelatedProducts` |
| `/dashboard` | Zona privada "Mi plan AuraBio": último resultado, resumen e historial clicable | Funcional; requiere sesión | Supabase (`getLatestRecommendationResult`, `getRecommendationHistory`) | `DashboardPanel` |
| `/dashboard/results/[id]` | Experiencia premium de solo lectura para un análisis histórico, sin recalcular ni crear registros | Funcional; requiere sesión y propiedad del resultado | Supabase (`getRecommendationResultById`) + assessment relacionado | `SavedResultPanel`, `ResultExperience`, `RecommendationCard` |
| `/account` | Datos de cuenta, actualización de perfil, logout | Funcional, **pendiente de polish** | Supabase (`getProfile`, `upsertProfile`) | `AccountPanel` |
| `/login`, `/register` | Auth email+contraseña; redirigen a `/dashboard` si ya existe sesión | Funcionales | Supabase Auth | `AuthPageGuard`, `LoginForm`, `RegisterForm`, `ConsentChecklist` |
| `/pricing` | Planes Gratis/Pro/Premium preparados para Stripe | Visual; pago real pendiente | Estático | Cards de planes |
| `/admin` | Panel administrativo **de ejemplo con datos hardcodeados**; TODO: proteger por rol | Demo, sin protección de rol | Ninguno real | Cards y tabla estáticas |
| `/privacy`, `/terms` | Páginas legales | Funcionales | Estático | — |

## API routes

| Ruta | Método | Función | Sin configuración |
| --- | --- | --- | --- |
| `/api/ai/explain` | POST | Valida el perfil con Zod, ejecuta `generateRecommendation` con `generateAiExplanation` y devuelve el `RecommendationResult` completo | Funciona siempre; sin `OPENAI_API_KEY` la explicación sale del fallback local |
| `/api/stripe/checkout` | GET | Crea una sesión de Stripe Checkout (suscripción, plan Pro) y redirige | Devuelve JSON `{ status: "pendiente_configuracion" }` |
| `/api/webhooks/stripe` | POST | Verifica la firma del webhook y devuelve el tipo de evento (sin procesar eventos de negocio todavía) | Devuelve `pendiente_configuracion` |

## Anclas relevantes

- `/#objetivos`, `/#science`, `/#disclaimer` — secciones de la home enlazadas desde el header/footer (con `scroll-mt-24` para el header sticky).
- `/marketplace#catalogo` — ancla del catálogo desde el hero de la tienda.
- `/marketplace/[slug]#evidencia` — destino del CTA "Ver evidencia" de /results (con highlight `:target`).
