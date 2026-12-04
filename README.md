# MIMS Chile · Sitio web

Sitio web en producción de **MIMS Chile**, empresa especializada en la reparación y mantención de filtros VPA, filtros prensa y megafiltros para la minería. Es un proyecto para un cliente real, que hice mientras estudiaba en Duoc UC.

**Sitio en vivo:** [mimschile.cl](https://mimschile.cl/)

<p align="center">
  <img src="docs/prototype-desktop.png" alt="Portada del sitio de MIMS Chile en escritorio" width="70%">
  <img src="docs/prototype-mobile.png" alt="Portada del sitio de MIMS Chile en celular" width="22%">
</p>

## Qué incluye

- Catálogo de seis servicios, una sección de megafiltros y cuatro casos reales con fotos de antes y después.
- Video de una prueba neumática real en una placa reparada.
- Noticias que MIMS publica por su cuenta desde un panel de administración, sin tocar código.
- Formulario de cotización con fotos adjuntas, procesado por Netlify Forms y con un honeypot contra spam.
- Contacto directo por teléfono, correo y WhatsApp.
- SEO: metadatos, Open Graph, datos estructurados de la empresa (JSON-LD) y sitemap.
- Diseño responsive para escritorio, tablet y celular.
- Accesibilidad: enlace para saltar al contenido, pestañas de casos con roles ARIA y navegación por teclado, y animaciones que respetan la preferencia de movimiento reducido.

## Cómo funciona

El sitio es HTML, CSS y JavaScript sin frameworks ni paso de build, alojado en Netlify. Cada push a `main` se publica solo.

```mermaid
flowchart LR
  E["Editor de MIMS"] -->|"login por invitación"| A["Panel /admin (Decap CMS)"]
  A -->|"commit con Git Gateway"| R["GitHub (main)"]
  R -->|"deploy automático"| N["Netlify"]
  N --> S["mimschile.cl"]
  V["Visitante"] -->|"formulario con fotos"| F["Netlify Forms"]
```

- **Noticias:** el editor entra a `/admin` con Netlify Identity. Decap CMS guarda los cambios en `datos/noticias.json` y las imágenes en `assets/img/noticias/` con un commit a `main`, y Netlify vuelve a publicar el sitio.
- **Tarjetas de noticias:** `app.js` lee el JSON y arma cada tarjeta con `createElement` y `textContent`, sin `innerHTML` con datos externos.
- **Interacción:** `script.js` maneja el menú móvil, las pestañas de casos, el selector de WhatsApp y el envío del formulario con `fetch`, sin recargar la página.

## Estructura

```
.
├── index.html          Página principal
├── styles.css          Estilos y diseño responsive
├── script.js           Menú, pestañas, WhatsApp y formulario
├── app.js              Carga y muestra las noticias
├── datos/
│   └── noticias.json   Noticias que edita el CMS
├── admin/
│   ├── index.html      Panel de Decap CMS
│   └── config.yml      Campos de las noticias y conexión con Git Gateway
├── assets/             Imágenes, logos y video
├── docs/               Capturas del sitio
└── sitemap.xml
```

## Correr en local

No hay dependencias que instalar. Desde la carpeta del proyecto:

```bash
python -m http.server 8000
```

Luego abre http://localhost:8000. Las noticias se cargan desde `datos/noticias.json`. El formulario y el login del panel dependen de Netlify, así que se prueban en un Deploy Preview.

## Seguridad

- El repositorio no tiene claves ni credenciales.
- El panel solo admite usuarios invitados y con el correo confirmado.
- El contenido del CMS se muestra como texto, nunca como HTML.

## Autor

Diseñado, desarrollado y mantenido por **Ignacio Jaña**, con Codex como asistente de programación.

[GitHub](https://github.com/Immorningstaar) · [LinkedIn](https://www.linkedin.com/in/ignacio-ja%C3%B1a-olivarez/)

## Contenido y marcas

El código se comparte como muestra de portafolio. Las fotos, los textos, el logo y el video son de MIMS Chile, y las marcas de fabricantes y clientes pertenecen a sus respectivos dueños. Nada de eso está licenciado para reutilizarse.
