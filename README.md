# Portafolio de Miguel Ángel Madroñero

Sitio multipágina generado con Astro y TypeScript. Todas las rutas producen HTML estático. El menú móvil, los enlaces y el contenido funcionan incluso si el navegador tiene JavaScript desactivado.

## Desarrollo local

Se necesita Node.js 22.12 o superior y npm. El proyecto incluye el archivo de bloqueo de dependencias.

```sh
npm ci
npm run dev
```

Abre [la portada de desarrollo](http://localhost:4321/portafolio-miguel-angel/). El prefijo forma parte de todas las URL porque el sitio se aloja en un proyecto de GitHub Pages.

Para comprobar la salida estática y servirla localmente:

```sh
npm run build
npm test
npm run preview -- --port 4322 --host 127.0.0.1
```

[Vista previa de producción](http://127.0.0.1:4322/portafolio-miguel-angel/). Las pruebas nativas de Node comprueban los archivos distribuidos, el mapa del sitio, los metadatos únicos y los enlaces entre páginas. Ejecútalas después de compilar.

## Dónde editar

| Contenido | Archivo |
| --- | --- |
| Dominio, prefijo, generación estática | `astro.config.mjs` |
| Datos de contacto, menú y función `path()` | `src/data/site.ts` |
| Experiencia, formación y fechas | `src/content/trajectory.ts` |
| Casos, tecnologías y habilidades | `src/data/work.ts` |
| Proyectos web, disponibilidad y capturas | `src/data/projects.ts` y `src/assets/projects/` |
| Retrato original | `src/assets/profile.webp` |
| Composición de cada página | `src/pages/` |
| Metadatos, datos estructurados y navegación entre documentos | `src/layouts/Base.astro` |
| Ilustraciones y bloques reutilizables | `src/components/` |
| Tipografía, colores, espaciado y movimiento | `src/styles/global.css` y `src/styles/motion.css` |

Los índices de trabajo y proyectos, las rutas dinámicas y el sitemap usan los mismos datos. Los cinco casos profesionales incluyen diagramas originales. Las imágenes de los cinco sitios accesibles son capturas públicas de escritorio y móvil.

El retrato procede del [portafolio anterior](https://miguelangelmadronero.github.io/portafolio-miguel-angel/). La certificación de inglés EF SET de 2024 y la descripción de la masterclass aparecen en el [perfil profesional de Miguel](https://co.linkedin.com/in/miguel-%C3%A1ngel-madro%C3%B1ero-sequeira-front-end). DM Sans se sirve localmente con la licencia incluida en `public/fonts/OFL.txt`.

## Movimiento y accesibilidad

La bienvenida se reproduce una vez por sesión de pestaña. Abre una pestaña nueva directamente en la URL para verla otra vez. La navegación a una sección con fragmento, el movimiento reducido y el bloqueo de almacenamiento omiten la bienvenida. La capa parte oculta, no intercepta clics y su propia animación CSS la retira. Un temporizador de respaldo elimina la activación.

La navegación usa enlaces HTML y View Transitions entre documentos compatibles. Solo la ilustración o captura correspondiente al detalle se comparte entre vistas. El historial del navegador gestiona la posición de lectura. El observador de aparición se desconecta en `pagehide`. Los navegadores sin soporte conservan la navegación normal.

## GitHub Pages

La salida publicable es `dist/`. El flujo de `.github/workflows/pages.yml` compila las solicitudes de cambio y puede desplegar desde `main`. Los comandos locales de desarrollo, compilación y pruebas no despliegan.

`sitemap.xml` contiene las páginas indexables. La 404 se excluye y lleva `noindex`. En GitHub Pages el archivo del proyecto queda en `/portafolio-miguel-angel/robots.txt`. Las reglas generales de los rastreadores dependen del `/robots.txt` del dominio. Si se administra el sitio raíz, allí se puede indicar [el sitemap del proyecto](https://miguelangelmadronero.github.io/portafolio-miguel-angel/sitemap.xml).

## Verificación visual

Prueba los anchos de 1920, 1440, 1280, 1024, 768, 390 y 360 px. Revisa la primera visita, la recarga, el desplazamiento, el menú con teclado, los casos y proyectos con atrás y adelante, la ruta inexistente y el acceso sin JavaScript. Mide Lighthouse sobre la vista previa de producción. El INP de laboratorio requiere interacciones y se registra por separado de Lighthouse. Los datos reales de campo solo estarán disponibles con tráfico de usuarios.
