# CV Quest · Cristo Fernando

CV interactivo en React, Vite y TypeScript. El sitio funciona con los recursos del propio proyecto, incluidos el paisaje, los personajes, los iconos y las fuentes.

## Recorrido

- **Experiencia** abre el puesto más reciente. Al elegir otra empresa cambian el personaje, el nivel, la barra de XP y las habilidades de esa etapa.
- **Habilidades** muestra las competencias acumuladas y separa las de las etapas posteriores. **Logros** reúne las certificaciones y los resultados. **Perfil** incluye el resumen, los estudios, la docencia, los idiomas y la disponibilidad.
- El CV abre en inglés en `/` y en español en `/es/`. Las secciones admiten enlaces como `/es/#skills`. Los enlaces antiguos con `?lang=es` siguen funcionando.
- **Descargar PDF** guarda el CV de una página en el idioma seleccionado desde cualquier sección. La impresión del navegador conserva la versión ampliada en A4.
- Los PDF de `public/Cristo-Abadia-CV-{EN,ES}.pdf` son archivos estáticos. Al cambiar la experiencia, las certificaciones o el contacto, actualiza ambos documentos junto con los datos del CV.
- Las guías de AWS y Azure están en `/comparaciones/`. En pantallas pequeñas, se eligen con un desplegable y las tablas se desplazan horizontalmente.
- La interfaz respeta la preferencia del sistema para reducir el movimiento.

## Requisitos
- Node.js 20+ (recomendado)
- npm 9+
- Docker y Docker Compose (opcional)

## Ejecucion local (sin Docker)
```bash
git clone https://github.com/pvtoCalvo/cv_rpg.git
cd cv_rpg
npm install
npm run dev
```

Abrir en navegador:
- `http://localhost:5173`
- `http://localhost:5173/comparaciones/`

## Build de produccion (sin Docker)
```bash
npm run build
npm run preview
```

## Páginas públicas

`npm run build` ejecuta `prerender.mjs` después de Vite. El directorio `dist/` incluye el CV completo en los dos idiomas, los enlaces canónicos y alternativos, los datos de perfil en JSON-LD, `robots.txt` y `sitemap.xml`. Las páginas se pueden leer sin JavaScript. Al cargar React se activa el modo interactivo.

El dominio principal es `https://senior-devops.com`. Los metadatos se definen en `src/seo.ts`. Las redirecciones de enlaces antiguos están en `nginx.conf`.

## Ejecucion con Docker
```bash
git clone https://github.com/pvtoCalvo/cv_rpg.git
cd cv_rpg
docker compose up -d --build
```

Abrir en navegador:
- `http://localhost:8081`
- `http://localhost:8081/comparaciones/`

## Ejecucion Docker para produccion
Usa el compose de produccion con contenedor endurecido y healthcheck:
```bash
git clone https://github.com/pvtoCalvo/cv_rpg.git
cd cv_rpg
cp .env.example .env
docker compose -f docker-compose.prod.yml up -d --build
```

Abrir en navegador:
- `http://TU_SERVIDOR:${CV_PORT}` (por defecto `8081`)
- `http://TU_SERVIDOR:${CV_PORT}/comparaciones/`

## Verificar salud del contenedor
```bash
curl http://localhost:8081/health
```

Debe responder:
- `ok`

## Actualizar en servidor
Dentro de la carpeta del proyecto en el servidor:
```bash
git pull
docker compose -f docker-compose.prod.yml up -d --build
```

## Parar o reiniciar
```bash
docker compose down
docker compose up -d
```

## Estructura principal
- `src/App.tsx`: UI principal y logica RPG.
- `src/resume.data.ts` y `src/resume.es.ts` contienen los datos del CV en inglés y español. Las dos listas de experiencia siguen el mismo orden, de la más reciente a la más antigua.
- `src/resume.builders.ts`: generacion de contenido/markdown/json.
- `src/theme.css` contiene la paleta, los marcos y las fuentes compartidas. `src/styles.css` define las vistas del CV.
- `src/PrintResume.tsx` y `src/print.css` definen la versión para impresión.
- `src/Icon.tsx` y `public/sword.svg` contienen los iconos pixelados.
- `comparaciones/index.html`: entrada de la SPA independiente de comparaciones.
- `src/comparaciones/`: codigo React de comparaciones (navegacion y render Markdown).
- `docs/`: guias Markdown fuente para comparaciones (AWS/monitorizacion/otros).
- `public/realm.webp` es el paisaje. `public/sprites/heroes.webp` y `public/sprites/locations.webp` son hojas de sprites de 2 × 2, ordenadas por etapa de izquierda a derecha y de arriba abajo.
- `Dockerfile`: build y runtime con Nginx.
- `docker-compose.yml`: servicio Docker (puerto `8081`).
- `docker-compose.prod.yml`: configuracion Docker para produccion.
- `.env.example`: variables de entorno para despliegue.

## Notas
- Si el puerto `8081` ya esta ocupado en tu servidor, cambia `docker-compose.yml`.
- Para cambiar el puerto en produccion, ajusta `CV_PORT` en `.env`.
- Para agregar nuevas comparativas, crea un `.md` dentro de `docs/`; la SPA `/comparaciones` lo carga automaticamente.
