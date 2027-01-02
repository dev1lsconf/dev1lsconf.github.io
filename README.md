# dev1lsconf.github.io

Soy dev1ls, desarrollo full-stack y uso BSD/Linux. Este es mi sitio personal: https://dev1lsconf.github.io

Está hecho a mano. Todo el HTML, CSS y JavaScript vive en un solo `index.html`. Sin frameworks, sin paso de build y sin dependencias que instalar. Las fuentes se cargan desde Google Fonts.

## Correrlo en local

```bash
python3 -m http.server 8000
```

Luego abre http://localhost:8000. También funciona con `npx serve .`.

## Archivos

- `index.html`: el sitio completo.
- `twtxt.txt`: mi feed de twtxt en texto plano.
- `.github/workflows/pages.yml`: el workflow que publica el sitio en GitHub Pages.
- `logo.png`: el logo, por si hace falta.

## Modificar el sitio

Casi todo se edita directo en `index.html`:

- Los proyectos están en `<section id="work">`; cada uno es una `<a class="project-card">`.
- Los colores están en las variables `:root`.
- El texto grande del hero está en `.hero-headline`.

## Deploy

Hago push a `main` y GitHub Actions se encarga del resto. El workflow está en `.github/workflows/pages.yml`.

## Licencia

MIT
