# Cambios SEO – Jhonatan Carreazo

## Cambios incluidos

- Renderizado inicial del contenido React en HTML estático durante el build (`scripts/prerender.tsx`).
- Hidratación del HTML prerenderizado con `hydrateRoot`.
- Título SEO y meta description más concisos y orientados a desarrollo web en Cartagena.
- URL canonical, directiva robots y metadatos Open Graph/Twitter con imagen social propia.
- Favicon SVG y Apple Touch Icon.
- Datos estructurados JSON-LD `Person` y `WebSite`, evitando horarios, precios y medios de pago no verificados.
- `robots.txt` y sitemap actualizado.
- Configuración de build de Netlify (`netlify.toml`) con Node 22.
- Cabeceras básicas de seguridad y caché para recursos estáticos.
- Texto de ubicación/actividad del Hero alineado con el título SEO.

## Cómo probar localmente

1. Instalar dependencias: `npm ci`
2. Generar el build: `npm run build`
3. Ejecutar vista previa: `npm run preview`
4. Abrir la URL local y comprobar que el contenido aparece sin depender de ejecutar JavaScript para obtener el HTML inicial.
5. Ver el código fuente de la página (no solo el inspector) y confirmar que dentro de `#root` hay texto, encabezados y enlaces.

## Antes de publicar

- Confirmar que el dominio principal configurado en Netlify sea `https://jhonatancarreazo.dev` y que HTTPS esté activo.
- Ejecutar el build y revisar que no haya errores de TypeScript ni de prerenderizado.
- Probar `https://jhonatancarreazo.dev/robots.txt`, `/sitemap.xml`, `/favicon.svg` y `/og-image.png` después del despliegue.
- En Google Search Console, enviar el sitemap y solicitar indexación de la página principal.

## Nota de validación

El entorno de preparación no pudo completar `npm ci` porque la descarga de dependencias agotó el tiempo de espera. Por eso, el build final debe ejecutarse localmente o en Netlify antes de dar estos cambios por validados. No se modificó el diseño visual principal ni se cambió React + Vite.
