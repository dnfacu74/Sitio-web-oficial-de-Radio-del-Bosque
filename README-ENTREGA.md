# Radio del Bosque — Entrega con guirnaldas navideñas

Esta carpeta contiene el proyecto completo de Radio del Bosque con la decoración basada en las guirnaldas reales de la referencia enviada.

La última corrección recupera el material real de los tramos internos de las guirnaldas inferiores. Se suavizó únicamente el contorno irregular de las ramas para que no falten partes ni queden puntas rectas o cortadas.

## Dónde colocar cada archivo

- `index.html`, `home.html`, `radio-site.html`, `server.js`, `package.json`, `app.config.ts`, `manus-routes.json` y `TODO.md`: carpeta principal del proyecto.
- `css/styles.css` y `css/radio-player.css`: carpeta `css/`.
- `js/radio-persistente.js`: carpeta `js/`.
- Las cuatro imágenes de decoración: carpeta `images/`.

## Assets de las guirnaldas

En `images/` están estos cuatro PNG transparentes:

- `garland-top-left-overlay.png`
- `garland-top-right-overlay.png`
- `garland-bottom-left-overlay.png`
- `garland-bottom-right-overlay.png`

Las guirnaldas inferiores conservan sus tramos completos y tienen el borde suavizado siguiendo el contorno de las ramas, no mediante un borrado rectangular.

## Ejecutar localmente

Desde esta carpeta ejecutar:

```bash
node server.js
```

Luego abrir `http://localhost:3000/`.

No se incluyen `.git`, `node_modules`, `dist` ni logs, para que la carpeta sea fácil de copiar y descargar.
