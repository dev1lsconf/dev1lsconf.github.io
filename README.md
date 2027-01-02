# dev1lsconf.github.io

Soy dev1ls (DEV1LS en el handle). Hago desarrollo full-stack, me muevo entre Fedora y OpenBSD, y me gustan las herramientas de terminal, los sistemas mínimos, las redes y el software open source. En el día a día uso Rust, Python, React/TypeScript, WASM y Blood, según lo que pida el problema.

Este repo es mi sitio personal: https://dev1lsconf.github.io

La idea es que el trabajo hable por sí solo: **code is evidence**. La web es estática, sin frameworks ni dependencias raras.

## Cómo está dividida la web

Es una sola página con varias secciones, en este orden:

- **Nav**: barra fija arriba con la marca de DEV1LS y enlaces a Work, About y GitHub. Al hacer scroll se le pone fondo.
- **Hero**: portada a pantalla completa con el título `CODE IS THE EVIDENCE`, una frase corta y botones para ver los proyectos o ir a mi GitHub. El fondo tiene una grilla y unos anillos que reaccionan al mouse.
- **Manifiesto**: tres notas que resumen cómo trabajo: sistemas mínimos, contexto primero y evidencia (software funcionando, no opiniones).
- **Work** (`#work`): la lista de mis seis proyectos. El primero, FLM-HARNESS, va destacado; el resto se lee como filas en escritorio y como tarjetas en el celular. Cada proyecto tiene nombre, descripción, tags y enlace al sitio del proyecto o a su repo.
- **About** (`#about`): un poco más sobre mí y cuatro principios: minimal por defecto, construir en público, stack pragmático y contexto sobre hype.
- **Contacto**: un bloque para ir directo a mi GitHub.
- **Footer**: el crédito y los enlaces finales.

## Archivos

Separé el código para no tener todo revuelto en un solo archivo:

- `index.html`: solo el contenido y el markup.
- `style.css`: todos los estilos; los colores están en las variables `:root`.
- `script.js`: el nav con scroll, la revelación de secciones, el parallax del hero y los botones magnéticos.

Las tipografías vienen de Google Fonts. No hay build ni paquetes que instalar.

## Correr en local

```bash
python3 -m http.server 8000
# o
npx serve .
```

Abre http://localhost:8000.

## Tocar algo

- Contenido y orden de las secciones: `index.html`.
- Colores, tamaños y layout: `style.css`.
- Animaciones e interacciones: `script.js`.
- Los proyectos están en `<section id="work">` dentro de `index.html`; cada uno es una `<a class="project-card">`.

## Licencia

MIT
