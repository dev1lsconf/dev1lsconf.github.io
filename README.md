# DEV1LS — Code is Evidence

Soy **dev1ls** (DEV1LS), desarrollador full-stack y usuario de BSD/Linux interesado en sistemas mínimos, herramientas open source y redes. Este es mi sitio web personal y mi portafolio.

- **Mi sitio en vivo:** <https://dev1lsconf.github.io/>
- **Mi repositorio:** <https://github.com/dev1lsconf/dev1lsconf.github.io>

Construí el sitio a mano como una sola página estática: **HTML + CSS + JavaScript vanilla en un único `index.html`**, sin frameworks, sin paso de build y sin dependencias de npm.

## Lo que incluye

- **Hero** con mi presentación, el eslogan y llamadas a la acción.
- **Franja de principios** con tres notas: enfoque, mentalidad y estándar.
- **Selected Work**: seis proyectos en tarjetas estáticas. El primero (FLM-HARNESS) es una tarjeta destacada a todo el ancho; en escritorio el resto se presenta como filas compactas en una sola columna y en móvil como tarjetas apiladas.
- **About**: mi declaración de principios, mi biografía y cuatro principios de trabajo.
- **CTA de contacto** hacia mi GitHub y pie de página.
- **`twtxt.txt`**: mi feed de microblog en texto plano en formato twtxt.

> Los proyectos y los enlaces están definidos directamente en el HTML. Esta versión **no** consume la API de GitHub ni genera las tarjetas dinámicamente.

## Diseño e interacción

- Trabajé una estética editorial en blanco y negro con paleta oscura monocroma mediante variables CSS en `:root`.
- Uso tipografías de Google Fonts: **Bebas Neue** (titulares), **Space Mono** (etiquetas/mono) e **Inter** (texto).
- El titular tiene animación de entrada y las secciones se revelan al hacer scroll con `IntersectionObserver`.
- El hero incluye parallax de la grilla y los anillos, además de un glow que sigue al cursor.
- Los botones del hero tienen efecto magnético y las tarjetas y enlaces tienen estados hover.
- Es responsive, con breakpoints en `1100px`, `900px` y `760px`.
- Respeta `prefers-reduced-motion`: reduce las animaciones al mínimo.
- El markup es semántico (`header`, `nav`, `main`, `section`, `footer`) y marqué los elementos decorativos con `aria-hidden`.

## Estructura

Así organicé el repositorio:

```
.
├── .github/
│   └── workflows/
│       └── pages.yml        # Publica el sitio en GitHub Pages
├── index.html               # Todo el sitio: HTML, CSS y JS
├── logo.png                 # Logo (disponible en /logo.png; no referenciado dentro de index.html)
├── twtxt.txt                # Mi feed twtxt
└── README.md
```

## Desarrollo local

No necesitas instalar nada. Sirve la raíz con cualquier servidor estático:

```bash
python3 -m http.server 8000
# o
npx serve .
```

Abre <http://localhost:8000>.

## Despliegue

Configuré el deploy con GitHub Actions. Cada push a `main` ejecuta [`.github/workflows/pages.yml`](.github/workflows/pages.yml):

1. Checkout del repositorio.
2. Configuración de GitHub Pages.
3. Empaquetado de la raíz del repositorio como artifact.
4. Despliegue a GitHub Pages.

Requisito: en **Settings → Pages → Build and deployment → Source** debe estar seleccionado **GitHub Actions**.

## Personalización

Todo el sitio vive en `index.html`. Si quieres cambiar algo:

- **Colores**: variables `--bg`, `--bg-elev`, `--text`, `--text-dim`, `--line`, etc. en el bloque `:root`.
- **Tipografías**: el `<link>` de Google Fonts y las reglas `font-family`.
- **Hero**: textos dentro de `.hero-headline` y `.hero-sub`.
- **Proyectos**: las tarjetas `<a class="project-card">` dentro de `<section id="work">`; edita `href`, `.project-name`, `.project-desc` y los `.tag`.
- **About y principios**: contenido de `<section id="about">`.
- **Feed twtxt**: edita `twtxt.txt` respetando el encabezado de comentarios y el formato `AAAA-MM-DDTHH:MM:SS-04:00<TAB>mensaje`.

## Licencia

La versión anterior de este README declaraba **MIT**, pero el repositorio no incluye un archivo `LICENSE`. Para que esa licencia sea efectiva, debo agregar un `LICENSE` con el texto de la licencia MIT y mi nombre.
