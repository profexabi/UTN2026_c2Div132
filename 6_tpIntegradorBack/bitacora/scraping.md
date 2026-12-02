# Que el web scraping?
**El web scraping** (o raspado web) es una técnica automatizada que utiliza programas de software para **extraer información específica** de sitios web. Mediante la simulación de la navegación humana, estos bots descargan el código **HTML** de las páginas y transforman los datos no estructurados en formatos **estructurados** (como bases de datos, hojas de cálculo CSV o JSON) para su posterior análisis.

A diferencia del *crawling* (rastreo) que usan los motores de búsqueda para indexar la web, el scraping se enfoca en la recolección de datos concretos y masivos para aplicaciones como:

*   **Análisis de mercado y benchmarking** de la competencia.
*   **Monitorización de precios** en tiempo real.
*   **Generación de leads** y recopilación de datos de contacto.
*   **Entrenamiento de modelos** de Inteligencia Artificial y Machine Learning.


---

## Librerias node.js para hacer web scraping
Las mejores librerías de **Node.js** para web scraping se dividen según la necesidad de renderizado de JavaScript y la complejidad del proyecto. Para sitios estáticos, **Cheerio** (análisis HTML estilo jQuery) y **Axios** (cliente HTTP) son la combinación estándar por su velocidad y ligereza. Para sitios dinámicos que requieren interacción o renderizado completo, **Playwright** y **Puppeteer** son las opciones dominantes, siendo Playwright preferido por su soporte multi-navegador y estabilidad. Para proyectos a gran escala que requieren orquestación de colas, reintentos y gestión de sesiones, **Crawlee** actúa como un framework completo integrado.

### Comparativa de Herramientas Principales

| Herramienta | Categoría | Renderiza JS | Ideal Para |
| :--- | :--- | :--- | :--- |
| **Cheerio + Axios** | Parser + HTTP | No | Extracción rápida de HTML estático y APIs JSON. |
| **Playwright** | Automatización de navegador | Sí | Sitios interactivos, SPA y sitios inestables/multi-navegador. |
| **Puppeteer** | Automatización de navegador | Sí | Automatización enfocada en Chrome/Chromium con acceso directo al protocolo DevTools. |
| **Crawlee** | Framework de rastreo | Sí (opcional) | Rastreo masivo con gestión de colas, concurrencia y reintentos automáticos. |
| **jsdom** | Emulación DOM | Parcial (scripts inline) | Manipulación del DOM en Node.js sin lanzar un navegador real. |

### Recomendación de Uso

*   **Sitios Estáticos:** Utilice **Cheerio** con **Axios** o la función nativa `fetch` de Node.js (v18+) para el máximo rendimiento y mínima sobrecarga.
*   **Sitios Dinámicos (SPA):** Utilice **Playwright** para mayor fiabilidad y soporte cruzado, o **Puppeteer** si el entorno es exclusivamente Chrome.
*   **Escalabilidad:** Adopte **Crawlee** cuando necesite manejar miles de páginas con gestión avanzada de errores, rotación de proxies y colas de trabajo.
