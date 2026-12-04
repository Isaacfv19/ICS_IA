# EJER_05.1 Iniciación a Next.js

Nombre y grupo: Isaac Fernández Valdés, 2º DAW

## Tabla 1 · El proyecto por dentro

| Elemento | Para qué sirve |
| --- | --- |
| `app/` | Contiene las rutas, layouts y componentes de la aplicación (App Router). |
| `app/page.tsx` | Página de la ruta `/`, la de inicio. |
| `app/layout.tsx` | Layout raíz, envuelve todas las páginas con el HTML, la cabecera y el pie. |
| `app/globals.css` | Estilos globales, aquí se importa Tailwind. |
| `public/` | Archivos estáticos que se sirven tal cual, como imágenes o iconos. |
| `package.json` | Dependencias del proyecto y scripts (`dev`, `build`, `start`). |
| `next.config.ts` | Configuración de Next.js. |
| `node_modules/` | Paquetes instalados con npm, se puede borrar y recuperar con `npm i`. |

## Tabla 2 · Carpetas y rutas

| Archivo | Dirección o «no es ruta» | Explicación |
| --- | --- | --- |
| `app/page.tsx` | `/` | Es el `page.tsx` de la carpeta raíz. |
| `app/sobre/page.tsx` | `/sobre` | La carpeta `sobre` crea la dirección y `page.tsx` la hace pública. |
| `app/aulas/page.tsx` | `/aulas` | La carpeta `aulas` crea la dirección y `page.tsx` la hace pública. |
| `app/materiales/lista.tsx` | no es ruta | Solo los archivos `page.tsx` crean rutas, `/materiales` y `/materiales/lista` dan 404. |
| `app/aulas/horario/page.tsx` (imagina que lo creas) | `/aulas/horario` | Carpeta anidada dentro de `aulas` con su `page.tsx`. |

## Pregunta 1 (parte 3)

En `app/layout.tsx`, porque envuelve todas las páginas y lo que se pone ahí aparece en todas las rutas.

## Pregunta 2 (parte 4)

Primera frase del error: «You're importing a component that needs `useState`. This React Hook only works in a Client Component.»

Next.js dice que `useState` solo funciona en componentes de cliente y que hay que marcar el archivo con `"use client"`.

## Pregunta 3 (parte 4)

Que `TarjetaAula` se ha generado en el servidor, el HTML ya llega completo al navegador.

## Pregunta 4 (parte 4)

Porque no usa estado, eventos ni el navegador. Un componente de servidor puede contener a uno de cliente, y la directiva `"use client"` solo hace falta en el que usa esas funciones.

## Tabla 3 · Resultado de `npm run build`

| Ruta | ○ o ƒ |
| --- | --- |
| `/` | ○ |
| `/aulas` | ○ |
| `/sobre` | ○ |

## Tabla 4 · ¿Servidor o cliente?

| Elemento | Servidor o cliente | Justificación |
| --- | --- | --- |
| `app/layout.tsx` | servidor | Solo define la estructura HTML, sin estado ni eventos. |
| `TarjetaAula` | servidor | Solo muestra datos recibidos por props. |
| `BotonFavorita` | cliente | Usa `useState` y un evento `onClick`. |
| Un pie de página con texto fijo | servidor | Contenido estático, no necesita interacción. |
| Una lista de aulas leída de un array | servidor | Solo recorre datos y los pinta, sin interacción. |
| Un campo de búsqueda que filtra mientras escribes (`onChange`) | cliente | Necesita estado y eventos del navegador. |
| Un menú que se abre y se cierra al pulsar un botón | cliente | Necesita estado y un evento de clic. |
