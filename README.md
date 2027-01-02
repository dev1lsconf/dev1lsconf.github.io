# DEV1LS — Code is Evidence

Sitio web personal y portafolio de **dev1ls** (DEV1LS): desarrollador full-stack, usuario de BSD/Linux, interesado en sistemas mínimos, herramientas open source y redes.

- **Sitio en vivo:** <https://dev1lsconf.github.io/>
- **Repositorio:** <https://github.com/dev1lsconf/dev1lsconf.github.io>

Es una sola página estática construida a mano: **HTML + CSS + JavaScript vanilla en un único `index.html`**, sin frameworks, sin paso de build y sin dependencias de npm.

## Contenido

- **Hero** con presentación, eslogan y llamadas a la acción.
- **Franja de principios** con tres notas: enfoque, mentalidad y estándar.
- **Selected Work**: seis proyectos en tarjetas estáticas. El primero (FLM-HARNESS) es una tarjeta destacada a todo el ancho; en escritorio el resto se presenta como filas compactas en una sola columna y en móvil como tarjetas apiladas.
- **About**: declaración de principios, biografía y cuatro principios de trabajo.
- **CTA de contacto** hacia GitHub y pie de página.
- **`twtxt.txt`**: feed de microblog en texto plano en formato twtxt.

> Los proyectos y enlaces están definidos directamente en el HTML. Esta versión **no** consume la API de GitHub ni genera las tarjetas dinámicamente.

## Diseño e interacción

- Estética editorial en blanco y negro con paleta oscura monocroma mediante variables CSS en `:root`.
- Tipografías de Google Fonts: **Bebas Neue** (titulares), **Space Mono** (etiquetas/mono) e **Inter** (texto).
- Animación de entrada del titular y revelado de secciones al hacer scroll con `IntersectionObserver`.
- Hero con parallax de la grilla y los anillos, más un glow que sigue al cursor.
- Botones del hero con efecto magnético y estados hover en tarjetas y enlaces.
- Diseño responsive con breakpoints en `1100px`, `900px` y `760px`.
- Respeta `prefers-reduced-motion`: reduce las animaciones al mínimo.
- Markup semántico (`header`, `nav`, `main`, `section`, `footer`) y elementos decorativos marcados con `aria-hidden`.

## Estructura

```
.
├── .github/
│   └── workflows/
│       └── pages.yml        # Publica el sitio en GitHub Pages
├── index.html               # Todo el sitio: HTML, CSS y JS
├── logo.png                 # Logo (disponible en /logo.png; no referenciado dentro de index.html)
├── twtxt.txt                # Feed twtxt (microblog en texto plano)
└── README.md
```

## Desarrollo local

No hay que instalar nada. Sirve la raíz con cualquier servidor estático:

```bash
python3 -m http.server 8000
# o
npx serve .
```

Abre <http://localhost:8000>.

## Despliegue

Cada push a `main` ejecuta [`.github/workflows/pages.yml`](.github/workflows/pages.yml):

1. Checkout del repositorio.
2. Configuración de GitHub Pages.
3. Empaquetado de la raíz del repositorio como artifact.
4. Despliegue a GitHub Pages.

Requisito: en **Settings → Pages → Build and deployment → Source** debe estar seleccionado **GitHub Actions**.

## Personalización

Todo el sitio vive en `index.html`:

- **Colores**: variables `--bg`, `--bg-elev`, `--text`, `--text-dim`, `--line`, etc. en el bloque `:root`.
- **Tipografías**: el `<link>` de Google Fonts y las reglas `font-family`.
- **Hero**: textos dentro de `.hero-headline` y `.hero-sub`.
- **Proyectos**: las tarjetas `<a class="project-card">` dentro de `<section id="work">`; edita `href`, `.project-name`, `.project-desc` y los `.tag`.
- **About y principios**: contenido de `<section id="about">`.
- **Feed twtxt**: edita `twtxt.txt` respetando el encabezado de comentarios y el formato `AAAA-MM-DDTHH:MM:SS-04:00<TAB>mensaje`.

## Licencia

El README anterior indicaba **MIT**, pero el repositorio no incluye un archivo `LICENSE`. Para que esa licencia sea efectiva, agrega un archivo `LICENSE` con el texto de la licencia MIT y el nombre del autor.
