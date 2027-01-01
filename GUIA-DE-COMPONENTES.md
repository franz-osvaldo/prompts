# Guía de componentes del libro

Los mockups aportan el contenido. Cada capítulo se arma con estos componentes, sin estilos ni scripts propios. Este archivo no se publica en el sitio.

| Necesidad | Marcado |
|---|---|
| Cabecera | `.hero` con `.cap`, `h1`, `.meta` y un `svg.art` de `viewBox="0 0 400 270"` |
| Autor y fecha | `.byline` |
| Apertura | `p.lead` |
| Sección numerada | `h2.heading` con `<span>1.</span>`; en los capítulos de patrones, la plantilla siempre es `#sec3` |
| Prompt | `figure.prompt > figcaption + pre > code` (el botón de copiar se añade solo) |
| Encabezados del prompt | `<b class="patron">` para el patrón del capítulo (dorado) y `<b>` para el resto (turquesa) |
| Contenido desplegable | `details > summary` |
| Respuesta de ejemplo | `.letter`, con origen en `small` |
| Mensaje de chat | `.message` |
| Entrevista | `.chat-note` y `.chat > .turn`, `.turn.user`, `.turn.final` |
| Imágenes para comparar | `.images > figure > img + figcaption` y `p.images-note`; en WebP dentro de `assets/img/` (se amplían solas) |
| Pregunta clave | `p.key` |
| Recomendación | `aside.tipbox > strong + p` |
| Pausa y cierre | `.pause` y `p.finale` |
| Cita | `a.cite[href="#refN"]` y `.ref#refN[data-nota]` |

Al cambiar `libro.css` o `libro.js`, aumentar `?v=` en todas las páginas.

## Temas

El claro es el predeterminado y el oscuro se activa con el botón de la barra. Usar siempre variables de color de `libro.css`, nunca valores fijos, para que ambos funcionen.
