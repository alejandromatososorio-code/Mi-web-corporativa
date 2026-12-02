# Disruption · web corporativa

Sitio estático (HTML + CSS + JavaScript, sin compilar y sin dependencias). Se publica tal cual en GitHub Pages.

## Archivos
```
index.html          contenido, SEO y datos estructurados
css/styles.css      estilos (tokens de marca arriba del todo)
js/main.js          menú, demostración, calculadora, formulario (datos del negocio en MARCA)
fonts/              Newsreader e Inter Tight, autoalojadas (licencia OFL incluida)
img/fundador.webp   FOTO A COLOR DEL FUNDADOR: no viene en este paquete, ya está en tu repositorio
og.png  apple-touch-icon.png  favicon.svg  robots.txt  sitemap.xml
```

## Publicar (desde el móvil, en GitHub)
1. Abre el repositorio `Mi-web-corporativa` en github.com.
2. Sube estos archivos y carpetas a la raíz, sobrescribiendo los existentes: `index.html`, `css/`, `js/`, `fonts/`, `og.png`, `apple-touch-icon.png`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `LEEME.md`.
3. NO borres ni sustituyas `img/fundador.webp`. Antes de publicar, ábrela y comprueba que es la foto a color (ver «Pendiente»).
4. Haz «Commit changes» en la rama que publica Pages (Settings → Pages te dice cuál es).
5. Espera 1-2 minutos y abre `https://alejandromatososorio-code.github.io/Mi-web-corporativa/`. Si ves el diseño anterior, recarga sin caché.

## Editar datos
- WhatsApp, correo y precio por área: objeto `MARCA` en `js/main.js` y los enlaces `wa.me` / `mailto:` de `index.html` (búscalos con el buscador de GitHub).
- Precio visible: sección `#contratacion`, pregunta de precio de las FAQ y datos estructurados (JSON-LD) en `<head>`.

## Variables y secretos
Ninguno. No hay claves ni servidores. El formulario solo redacta un mensaje para WhatsApp o correo.

## Qué está verificado
Ver `INFORME-ENTREGA.md`.
