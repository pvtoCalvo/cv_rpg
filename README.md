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

## Preguntar al CV

El botón de la cabecera abre un asistente en español e inglés. Al activarlo por primera vez, el navegador descarga los modelos del propio sitio (528 MB en total) y el motor de WebAssembly. El CV, los PDF y las páginas de los buscadores funcionan sin activar la IA. La descarga puede tardar varios minutos y la inferencia requiere memoria adicional, especialmente en móvil.

- El navegador genera el índice a partir de los datos del CV en cada idioma. Multilingual E5 Small calcula los vectores de los fragmentos y de la pregunta. La búsqueda combina similitud semántica y coincidencias ponderadas por frecuencia para conservar nombres técnicos y siglas.
- Qwen3 0.6B genera la respuesta en la CPU mediante WebAssembly con wllama. El personaje responde en primera persona. La generación se limita a hechos del CV y puede incluir una confirmación o un ejemplo del trabajo en una empresa. Se pueden desplegar los extractos originales. Si la puntuación es baja, el asistente indica que no encontró el dato. La búsqueda puede recuperar un apartado relacionado que no responda exactamente a la pregunta.
- El chat usa los últimos dos turnos para interpretar preguntas de seguimiento y detecta el idioma automáticamente. El selector permite elegir español o inglés. Las preguntas, respuestas y fuentes se guardan en localStorage en este navegador hasta que se borra el historial o los datos del sitio. Si se bloquea el almacenamiento, el historial solo dura durante la sesión. Las consultas se procesan en el dispositivo.
- La caché del navegador guarda los modelos por bloques si hay espacio. El visitante puede borrarlos. Al cerrar el diálogo, se libera la memoria de los modelos tras 90 segundos.
- Usa HTTPS o localhost. Conserva las cabeceras COOP y COEP de Nginx en el proxy inverso para que WASM pueda usar hasta cuatro hilos. Sin aislamiento se usa un solo hilo.

### Preparación y pruebas

El primer arranque de desarrollo y la compilación ejecutan `npm run models`. Docker prepara los mismos archivos en una capa reutilizable. Se necesita acceso a Hugging Face durante la primera compilación. Las revisiones y los SHA-256 están en `src/models.json`. Los pesos se guardan en `public/models/`, se copian a `dist/models/` y quedan fuera de Git. Publica el directorio `dist/` completo, incluidos los archivos GGUF y WASM.

Para preparar los modelos desde copias locales, guarda los GGUF originales como `e5.gguf` y `qwen.gguf` y ejecuta `npm run models -- /ruta/a/los/archivos`. El script verifica ambas descargas y añade a E5 el metadato `token_type_count` que requiere llama.cpp. Los datos de los tensores permanecen intactos.

Con Chrome instalado, ejecuta `npm run build` y después `npm run test:rag`. La prueba levanta una vista previa local, desactiva la red tras cargar los modelos y comprueba preguntas en ambos idiomas, fuentes, consultas sin datos, continuidad tras recargar, borrado del historial, caché y diseño móvil.

Modelos y licencias en [ai-licenses.txt](public/ai-licenses.txt), [E5 Q8_0](https://huggingface.co/cstr/multilingual-e5-small-GGUF) y [Qwen3 Q4_K_M](https://huggingface.co/unsloth/Qwen3-0.6B-GGUF).

## Requisitos
- Node.js 20.19+ (recomendado)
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
