# Web de Artesanos MR del Río

Web estática e informativa de Artesanos MR del Río (panadería y pastelería artesana 100% sin gluten, Santiago de Compostela).

- `src/data.mjs`: textos, productos y puntos de venta.
- `src/build.mjs`: genera las páginas HTML en `public/`.
- `public/`: la web lista para publicar (Cloudflare Pages, sin paso de compilación).

Para cambiar contenido: editar `src/data.mjs` (o `src/build.mjs`), ejecutar `node src/build.mjs` y subir los cambios.

## Cloudflare Pages

- Framework: ninguno
- Comando de compilación: (vacío)
- Directorio de salida: `public`

## Origen del contenido

Textos e imágenes recuperados de copias limpias de la web anterior (Joomla), anteriores a la infección detectada en 2026. No se ha reutilizado nada de su código.
