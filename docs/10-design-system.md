# 10 · Sistema de diseño

## Identidad

AuraBio combina health-tech clínico, ciencia accesible y una presentación premium sobria. La confianza debe proceder de la claridad, la evidencia graduada, los límites visibles y una jerarquía limpia, no de claims agresivos.

## Tokens

Los tokens viven en `apps/web/src/app/globals.css`:

- Verde oscuro `#002b25`: marca, titulares y acciones principales.
- Verde menta `#baede2`: fondos de apoyo y selección.
- Azul ciencia `#0056b3` y azul secundario `#0052d2`: información y tecnología.
- Amarillo `#ffeb5f`: acento y avisos moderados.
- Blanco clínico, superficies suaves y bordes gris verdoso.
- Error `#ba1a1a`.

`Inter` se usa para cuerpo y controles; `Manrope`, para display y titulares. Se cargan con `next/font/google`.

## Layout y componentes

- `.container-grid`: máximo 1280 px, margen móvil de 16 px y margen de 48 px desde `md`.
- Cards: fondo blanco, borde sutil, radios amplios y sombras limitadas.
- Badges: evidencia, estado o contexto; nunca sustituyen una explicación.
- Botones: CTA principal verde, secundario con borde, acento amarillo y variantes discretas.
- `ProductVisual`: mockups SVG/CSS deterministas, sin fotografías externas ni apariencia de certificación real.
- Header: navegación completa en escritorio y CTA visible.
- Footer completo: home, results, marketplace, fichas, auth, dashboard y páginas generales mediante `AppShell`.
- Assessment: cabecera y footer mínimos propios, sin navegación móvil fija.

## Superficies

- **Marketplace:** hero de colección, compromisos, recomendados locales, filtros funcionales por objetivo/evidencia y catálogo.
- **Ficha:** galería, precio, evidencia, formato, seguridad, acordeones, relacionados y barra sticky.
- **Assessment:** una pregunta cada vez, progreso de 15 pasos, feedback, pausas de seguridad y carga final.
- **Results:** resumen, afinidad, flags, recomendaciones, explicación, hábitos y disclaimer.

## Copy y CTAs

El tono es directo, prudente y en español de España. Se permiten “Empezar evaluación”, “Ver detalles”, “Ver evidencia”, “Guardar en mi plan” y “Consultar con un profesional sanitario”.

Reglas obligatorias:

- No usar **“Añadir al carrito”** hasta que exista carrito y checkout reales.
- No inventar reviews, estrellas, testimonios, ventas o certificaciones.
- No usar claims médicos ni prometer curas.
- No mostrar descuentos, escasez o precios anteriores falsos.
- No presentar afinidad o score como probabilidad de mejora.
- Usar “Evaluación IA” en navegación y encabezados, y “evaluación guiada” en frases explicativas.
- Mantener el footer mínimo en assessment y el footer premium completo en results, marketplace y ficha.

## UX

Las acciones deben ser reales o declarar claramente su estado demo. Los avisos no pueden depender solo del color. Se debe conservar foco visible, navegación por teclado, estados de carga/error/vacío y soporte para `prefers-reduced-motion`.
