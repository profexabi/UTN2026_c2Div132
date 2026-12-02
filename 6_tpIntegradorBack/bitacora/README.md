# TP Integrador Back Div 132

## Los 4 grandes dolores de cabeza
1. Falta un `return` y nos devuelve un 404 y luego un 200 o nos sigue procesando lo de abajo

2. Falta el `next()` en el middleware y por tanto nunca se procesa la respuesta y queda colgando. Una conexion HTTP no termina hasta que se retorna la respuesta http

3. Falta el `.js` en las importaciones de modulos locales

4. Si todo esto falla, seguramente le pifiamos escribiendo algo mal, fallo de sintaxis

---

# Diccionario de conceptos basicos

## Que es un endpoint?
Un endpoint es una combinacion de tres cosas
- Una ruta
- Un verbo HTTP (o accion HTTP, sea GET, POST, PUT, DELETE)
- Una logica

Es la combinacion entre un verbo, una ruta y la logica al detectar esta peticion en esta ruta 

`GET`	+	`/posts`	+ logica para obtener posts
`GET`	+	`/posts/1`	+ logica para obtener post con id 1
`PUT`	+	`/posts`	+ logica para modificar un posteo


---

## Que son las APIs?
Las APIs son basicamente funciones y herramientas con las que podemos interactuar con algo. Es un concepto muy amplio y abstracto, por eso es tan complicado de definir

- APIs Web: Funciones y herramientas que el navegador nos entrega para interactuar con el navegador
- APIs de Sistema Operativo: En Android, por ejemplo, si queremos usar la vibracion, el GPS, las notificaciones, clipboard, etc. Android nos proporcionara estas funcionalidades, y para acceder a ellas, usaremos las APIs de Android

Otro tipo de APIs muy comunes en el desarrollo web son las APIs REST (Restful API)
Las APIs REST son un tipo de API que se caracteriza por ser basicamente un puente entre una pagina web y una BBDD.
Es la aplicacion servidor la que crea estos puentes a traves de los endpoints

Los endpoints son tal como dice el nombre, puntos finales de informacion, pueden ser puntos de entrada de datos (endpoint que atiendan peticiones POST, PUT, etc) o puntos de salida de datos (GET)

### Caracteristicas de REST
- Usamos el protocolo HTTP
- Usamos JSON
- Es stateless, es decir, sin estado (no tiene memoria entre peticiones, por eso necesitamos las cookies)

---

## Recordando como se comunican dos computadoras en internet
- La arquitectura cliente-servidor consiste en una computadora cliente que le hace peticiones a una computadora servidor (servidor como proceso o tambien servidor fisico)
- La comunicacion en internet se produce por 3 protocolos, IP, TCP, HTTP
- El protocolo HTTP define el formato de las peticiones que hace el cliente (HTTP Request) y el formato de las respuestas que le da el servidor (HTTP Response)

## Que son los middlewares?
- **Son funciones que se ejecutan entre la peticion y la respuesta**, concretamente despues de que la aplicacion reciba una peticion y antes de que procese una respuesta
- Por eso el `next()` es tan importante, porque da paso al siguiente middleware o a que se procese la respuesta. Pero la conexion HTTP no termina hasta que no procesa una respuesta

## MVC (Modelo Vista Controlador / Model View Controller)
- Es un patron de arquitectura de software muy utilizado para organizar el codigo y separar las responsabilidades de la logica pesada de nuestra app
- Su objetivo es mejorar la escalabilidad, mantenimiento y reutilizacion de codigo para no tener todo en un solo archivo
- Es basicamente una estructura u orden para de organizar nuestro codigo


---

## Que es el tipo MIME de un archivo?
El **tipo MIME** (o tipo de medio) es una etiqueta estandarizada que indica la **naturaleza y el formato** de un archivo o conjunto de datos, permitiendo a navegadores, servidores y aplicaciones determinar cómo manejarlo. Su estructura consiste en un **tipo** principal y un **subtipo** separados por una barra diagonal, como en `text/html` o `image/jpeg`.

Originalmente diseñado para mejorar el intercambio de archivos adjuntos en correos electrónicos, hoy es fundamental en la web para que los navegadores rendericen correctamente el contenido (como mostrar una imagen o ejecutar un script) mediante el encabezado **Content-Type** en las respuestas HTTP.

*   **Sintaxis:** `tipo/subtipo` (ej. `audio/mp3`).
*   **Gestión:** La lista oficial está mantenida por la **IANA** (Internet Assigned Numbers Authority).
*   **Diferencia clave:** A diferencia de la extensión de archivo (que es solo una etiqueta de nombre), el tipo MIME describe el **formato real** del contenido interno.


---


# Que es refactorizar?
**Refactorizar** (o *refactoring*) es una técnica de ingeniería de software que consiste en **reestructurar el código fuente sin modificar su comportamiento externo**. El objetivo principal es mejorar la **legibilidad, mantenibilidad y claridad** del código, facilitando su lectura y futura modificación, sin añadir nuevas funcionalidades ni corregir errores específicos.

Durante este proceso, los desarrolladores aplican cambios pequeños y disciplinados, como:

*   Renombrar variables o métodos para mayor claridad.
*   Eliminar código duplicado o no utilizado.
*   Dividir funciones largas en bloques más pequeños.
*   Simplificar estructuras de control complejas.

La refactorización es fundamental para reducir la **deuda técnica** y asegurar que el software sea escalable y robusto a largo plazo, actuando como un "limpieza" interna que prepara el terreno para el desarrollo futuro.


---

# Que tipo de datos soporta JSON?
JSON soporta exactamente **seis tipos de datos**:

*   **Strings (Cadenas):** Secuencias de texto entre comillas dobles, permitiendo caracteres de escape.
*   **Numbers (Números):** Enteros o decimales (punto flotante), con o sin signo; **no** se usan comillas.
*   **Booleanos:** Valores lógicos estrictos: `true` o `false`.
*   **Null:** Representa un valor vacío o nulo explícito.
*   **Arrays (Arreglos):** Listas ordenadas de valores entre corchetes `[]`, que pueden contener cualquier tipo JSON válido.
*   **Objects (Objetos):** Colecciones de pares clave-valor entre llaves `{}`, donde las claves deben ser strings únicos.

Es crucial notar que JSON **no soporta** tipos avanzados como fechas, funciones o binarios nativos; estos deben representarse como **strings**. Además, valores como `undefined`, `NaN` o `Infinity` no son válidos en el formato estándar.


---




## CSR (Client Side Rendering) vs SSR (Server Side Rendering)
**Server-Side Rendering (SSR)** y **Client-Side Rendering (CSR)** son las estrategias principales de renderizado web, diferenciándose por dónde se genera el HTML y cómo se entrega al usuario.

**SSR (Renderizado en el Servidor)**
El servidor procesa la página y envía el HTML completo al navegador, lo que permite una indexación inmediata y una primera pintura rápida. Es ideal para contenido público que requiere buen SEO y datos actualizados por solicitud.
*   **Ejemplos:** Tiendas online (catálogos con stock en tiempo real), portales de noticias, blogs y páginas de productos donde la conversión y la visibilidad en buscadores son críticas.
*   **Implementación típica:** En Next.js, se logra usando `getServerSideProps` o `fetch` con `{ cache: 'no-store' }` en el servidor.

**CSR (Renderizado en el Cliente)**
El servidor envía una página HTML mínima (generalmente vacía) y un archivo JavaScript pesado; es el navegador del usuario quien descarga el JS, lo ejecuta y construye el contenido dinámicamente. Esto reduce la carga del servidor pero puede retrasar la visualización inicial del contenido.
*   **Ejemplos:** Dashboards privados, herramientas internas, aplicaciones bancarias, chats en tiempo real y redes sociales donde la interacción es constante y el SEO no es prioritario.
*   **Implementación típica:** En React/Next.js, se usa la directiva `'use client'` y se obtienen los datos mediante `useEffect` o hooks de estado una vez que el componente se monta en el navegador.

**Comparativa Rápida**

| Característica | SSR | CSR |
| :--- | :--- | :--- |
| **Generación de HTML** | En el servidor (por solicitud) | En el navegador (vía JS) |
| **SEO** | Excelente (HTML indexable al instante) | Limitado (depende de la cola de renderizado de Google) |
| **Velocidad Inicial (FCP)** | Rápida | Lenta (espera descarga y ejecución de JS) |
| **Carga del Servidor** | Alta (procesa cada solicitud) | Baja (solo sirve archivos estáticos) |
| **Uso Recomendado** | E-commerce, Blogs, Sitios Públicos | Dashboards, Apps Internas, UIs Muy Dinámicas |

En la práctica moderna, se utiliza un **enfoque híbrido**: páginas estáticas o de marketing con **SSG/SSR** para el SEO, y componentes interactivos o áreas privadas con **CSR**, permitiendo frameworks como Next.js mezclar ambas estrategias en la misma aplicación.
