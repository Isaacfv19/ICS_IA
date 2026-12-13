# EJER_05.2 · Rutas, estilos y primera API

Alumno: Isaac Fernández Valdés · Proyecto `mi-primer-next` (Next.js 16, TypeScript, Tailwind)

> Los valores de las tablas A, B y C están medidos con `npm run build` + `npm run start` y `curl`.
> Lighthouse (tabla D) hay que medirlo en Chrome: queda para rellenar.

## A. Direcciones del navegador (partes 2 y 3)

| URL | Qué se ve | Código HTTP |
| --- | --- | --- |
| `/aulas/3` | Detalle de «Taller de informática» con su etiqueta | 200 |
| `/aulas/99` | Página «Página no encontrada» (`not-found.tsx`) | 404 |
| `/aulas/abc` | Igual: `Number("abc")` es `NaN`, no hay aula | 404 |
| `/materiales` | Página «Página no encontrada» (ruta inexistente) | 404 |
| `/aulas?tipo=taller` | 1 resultado (el taller) | 200 |
| `/aulas?tipo=otra` | 5 resultados: `esTipo` descarta el valor y no filtra | 200 |
| `/aulas?tipo=taller&tipo=aula` | 5 resultados: llega una lista, no es texto, y se ignora | 200 |

**3.4 Favoritas** (razonado, hay que confirmarlo a mano en el navegador). Al filtrar por `Taller` solo queda el taller: `Aula 101` se desmonta y pierde su marca. Al volver a `Todos` el taller sigue marcado (no se desmontó) y `Aula 101` reaparece sin marcar. Al filtrar por `Aula` el taller se desmonta y, al volver, ya no está marcado. El estado de `BotonFavorita` vive en el navegador, dentro de cada componente, y desaparece cuando el componente deja de mostrarse.

## B. Peticiones con curl (parte 5)

| Orden | Código | Cuerpo de la respuesta |
| --- | --- | --- |
| `/api/aulas` | 200 | Array JSON con las 5 aulas |
| `/api/aulas?tipo=taller` | 200 | `[{"id":3,"nombre":"Taller de informática","planta":0,"capacidad":20,"tipo":"taller"}]` |
| `/api/aulas?tipo=otra` | 400 | `{"error":"Tipo no válido: otra"}` |
| `/api/aulas/2` | 200 | `{"id":2,"nombre":"Aula 204","planta":2,"capacidad":24,"tipo":"aula"}` |
| `/api/aulas/99` | 404 | `{"error":"No existe el aula 99"}` |

**5.4** `PaginaAulas` se ejecuta en el servidor, donde ya tiene acceso directo a `lib/datos.ts`. Hacer `fetch("/api/aulas")` añadiría una petición HTTP a sí mismo (más lenta, necesita URL absoluta y puede fallar) sin ningún beneficio. La API sirve para clientes externos o del navegador.

## C. Predicción de ○ / ƒ (parte 6)

La columna «Real» sale de la tabla `Route (app)` de `npm run build`. La predicción es la razonada antes de compilar.

| Ruta | Predicción | Real | Motivo |
| --- | --- | --- | --- |
| `/` | ○ | ○ | Contenido fijo, sin datos de la petición |
| `/sobre` | ○ | ○ | Contenido fijo |
| `/aulas` | ƒ | ƒ | Lee `searchParams` |
| `/aulas/[id]` | ƒ | ƒ | Segmento `[id]` sin `generateStaticParams` |
| `/api/aulas` | ƒ | ƒ | Lee `peticion.url` (`?tipo=`) en cada petición |
| `/api/aulas/[id]` | ƒ | ƒ | Segmento `[id]` sin `generateStaticParams` |

`npx tsc --noEmit` y `npx eslint`: sin errores.

## D. Lighthouse, accesibilidad (parte 4)

| Página | Puntuación inicial | Qué corregiste | Puntuación final |
| --- | --- | --- | --- |
| `/aulas` | _(medir en Chrome)_ | _(anotar si hubo fallos)_ | _(medir)_ |
| `/aulas/3` | _(medir en Chrome)_ | _(anotar si hubo fallos)_ | _(medir)_ |

Ya están incluidos: `lang="es"`, `<label htmlFor>` en el filtro, enlace «Saltar al contenido», foco visible y `aria-pressed` en el botón de favorita.

## E. Preguntas

1. **Filtro en la URL en vez de `useState`.** (a) Se puede compartir y recargar sin perder el filtro (la URL es el estado). (b) El botón Atrás recupera el filtro anterior, y el servidor puede leerlo para renderizar la lista ya filtrada.
2. **`"use client"`.** `FiltroTipo` usa `useRouter` (un hook) y un manejador de eventos, que solo existen en el navegador. `PaginaAulas` solo lee datos y devuelve JSX, así que puede ser de servidor. Sí sigue siendo de servidor: `"use client"` afecta al archivo que lo declara y a lo que importa, no a quien lo usa.
3. **Experimento 4.3.** Las etiquetas salieron sin color. Tailwind lee el código como texto y genera solo las clases que ve escritas enteras; `bg-${color}-100` no existe hasta ejecutar. Comprobado: con la clase dinámica, `bg-blue-100`, `bg-amber-100` y `bg-violet-100` desaparecen del CSS generado. Con `Record<TipoAula, string>` las clases aparecen completas en el código, así que Tailwind las detecta.
4. **Cuarto tipo `"sala"`.** `ETIQUETAS_TIPO` y `CLASES_TIPO` son `Record<TipoAula, string>`, y `TipoAula` se deriva de `TIPOS`: el compilador marca error en ambos («falta la propiedad `sala`») hasta que se añada.
5. **`esTipo` frente a `as TipoAula`.** `as` solo silencia al compilador: `"otra"` pasaría como `TipoAula` y rompería en ejecución (por ejemplo `CLASES_TIPO["otra"]` sería `undefined`). `esTipo` comprueba de verdad el valor en ejecución.
6. **`<Link>` frente a `<a>`.** `Link` navega en el cliente: no aparece un nuevo documento HTML en la pestaña Red, solo se pide lo necesario, y la página no se recarga (además precarga rutas visibles). `<a>` recarga el documento completo y pierde el estado de los componentes.
7. **Por qué no `fetch("/api/aulas")`.** Ver 5.4: el servidor ya tiene los datos a mano.
8. **«Saltar al contenido».** Permite pasar la cabecera y el menú con un solo `Tab` + `Enter`. Beneficia a quien navega con teclado o lector de pantalla (evita repetir el menú en cada página), y también a personas con dificultades motoras.
9. **404 de verdad.** Con el código 200 los buscadores y las herramientas creen que la página existe (y la indexan); un 404 real informa de que el recurso no existe. `notFound()` hace que Next.js responda con ese estado y muestre `not-found.tsx`.
