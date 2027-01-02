# Guía de componentes del libro

Los mockups aportan el contenido. Cada capítulo se arma con estos componentes, sin estilos ni scripts propios. Este archivo no se publica en el sitio.

| Necesidad | Marcado |
|---|---|
| Cabecera | `.hero` con `.cap`, `h1`, `.meta` y un `svg.art` de `viewBox="0 0 400 270"` |
| Título de tres líneas o más | `h1.long` |
| Autor y fecha | `.byline` |
| Apertura | `p.lead` |
| Sección numerada | `h2.heading` con `<span>1.</span>`; en los capítulos de patrones, la plantilla siempre es `#sec3` |
| Prompt | `figure.prompt > figcaption + pre > code` (el botón de copiar se añade solo) |
| Encabezados del prompt | `<b class="patron">` para el patrón del capítulo (dorado) y `<b>` para el resto (turquesa) |
| Contenido desplegable | `details > summary` |
| Respuesta de ejemplo | `.letter`, con origen en `small` |
| Respuesta sin saludo inicial | `.letter.plain` (no resalta el primer párrafo) |
| Mensaje de chat | `.message` |
| Entrevista | `.chat-note` y `.chat > .turn`, `.turn.user`, `.turn.final` |
| Imágenes para comparar | `.images > figure > img + figcaption` y `p.images-note`; en WebP dentro de `assets/img/` (se amplían solas) |
| Markdown escrito y visualizado | `.compare` con `figure.prompt` y `figure.preview > .rendered` (títulos como `p.t1` y `p.t2`) |
| Tablas o código dentro de un prompt | `span.exact[tabindex=0]` alrededor de esas líneas |
| Captura de pantalla | `figure.screenshot` con `img.light` e `img.dark` |
| Enlace destacado | `p.action > a` |
| Pregunta clave | `p.key` |
| Recomendación | `aside.tipbox > strong + p` |
| Definición | `p.definition` |
| Tareas que comparten un prompt | `.tasks > div > strong + p` seguido de `figure.prompt` y `p.tasks-note` |
| Línea de tiempo (tres hitos) | `ol.timeline > li` con `strong` (año), `span`, `cite` y `small` |
| Propiedades con icono | `.properties > section > h3 (svg) + p` |
| Catálogo de patrones | `.catalogue > section > h3 + ul > li` con `strong`, `small` (capítulo) y `p`; al publicar un capítulo, enlazar su nombre en el cap. 07 |
| Nota al pie de una tabla o figura | `p.note` |
| Tabla de probabilidades / de términos | `table.probs` / `table.terms` |
| Figura o recurso interactivo | `figure.panel > figcaption` |
| Simulador de muestreo | `figure.panel.sampler[data-start][data-slips="palabra:cantidad,…"]` con `.sampler-body` vacío; cargar `muestreo.js` después de `libro.js` |
| Esquema de flujo | `.flow` con `.flow-in`, `.flow-model` y `.flow-out` |
| Pausa y cierre | `.pause` y `p.finale` |
| Varias citas juntas | `span.cites` con `[`, los `a.cite` separados por comas y `]` |
| Cita | `a.cite[href="#refN"]` y `.ref#refN[data-nota]` |

Al cambiar `libro.css` o `libro.js`, aumentar `?v=` en todas las páginas.

## Temas

El claro es el predeterminado y el oscuro se activa con el botón de la barra. Usar siempre variables de color de `libro.css`, nunca valores fijos, para que ambos funcionen.

## Anchos

Solo hay dos: 734 px para el texto y 956 px para la barra, el banner y el pie. Nada dentro del capítulo sobresale de la columna de texto.
