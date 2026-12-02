# Que es una SPA (Single Page Application)?
Una **Single Page Application (SPA)** es una aplicación web que funciona principalmente desde una única página HTML, sin necesidad de recargar completamente el documento cada vez que el usuario navega o interactúa con ella.

La idea central es que el navegador carga una página inicial y, a partir de ese momento, **JavaScript se encarga de actualizar dinámicamente el contenido de la interfaz**.

## **1. ¿Cómo funciona una SPA?**

Imaginemos una aplicación web con tres secciones:

- Inicio
- Productos
- Perfil

En una web tradicional (Multi-Page Application o MPA), cada vez que navegás a otra sección, el navegador solicita una nueva página HTML al servidor.

**Web tradicional (MPA)**

**Navegador**

Usuario hace clic en «Productos»

HTTP request: GET /productos

**Servidor**

Procesa la solicitud y devuelve otro HTML

**Navegador**

Carga la nueva página completa

Recarga de página

En una SPA, el funcionamiento es diferente:

**Single Page Application (SPA)**

**Navegador**

Aplicación JavaScript ya cargada

Solicita solamente los datos necesarios

**Backend / API**

Devuelve datos, generalmente JSON

**Navegador**

JavaScript actualiza solamente los componentes necesarios

Sin recargar la página

Por ejemplo, cuando el usuario entra en Productos, JavaScript puede solicitar:

```
GET /api/products
```

El backend devuelve:

```
[
  {
    "id": 1,
    "name": "Notebook",
    "price": 850000
  },
  {
    "id": 2,
    "name": "Monitor",
    "price": 250000
  }
]
```

JavaScript recibe esos datos y actualiza la interfaz sin solicitar un nuevo documento HTML.

## **2. ¿Qué tiene que ver React con las SPA?**

React es una biblioteca de JavaScript que facilita la construcción de interfaces de usuario dinámicas mediante componentes.

Por ejemplo, podrías tener:

```
function App() {
  return (
    <div>
      <Navbar />
      <ProductList />
      <Footer />
    </div>
  );
}
```

Cada componente representa una parte de la interfaz.

Cuando cambia el estado de la aplicación, React actualiza las partes necesarias de la interfaz sin tener que recargar todo el documento.

Para manejar la navegación entre secciones, normalmente se utiliza una biblioteca como **React Router**.

Por ejemplo:

```
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="/profile" element={<Profile />} />
</Routes>
```

Aunque el usuario navegue entre tres direcciones diferentes, la aplicación puede seguir utilizando el mismo documento HTML.

## **3. ¿Qué tecnologías intervienen?**

Una arquitectura SPA habitual podría ser:

**Frontend — SPA**

React

React Router

JavaScript

CSS

Se ejecuta en el navegador. Renderiza la interfaz y gestiona la navegación.

HTTP / JSON / REST API

**Backend — API**

Node.js

Express

TypeScript

Procesa solicitudes, aplica lógica de negocio y gestiona la autenticación.

**Base de datos**

MySQL

PostgreSQL

MongoDB

Almacena los datos persistentes de la aplicación.

Esta arquitectura permite separar claramente el frontend del backend.

## **4. SPA vs. MPA: diferencias**

| Característica | SPA                         | MPA                         |
| -------------- | --------------------------- | --------------------------- |
| HTML           | Principalmente un documento | Múltiples documentos        |
| Navegación     | Sin recarga completa        | Generalmente recarga        |
| Renderizado    | Principalmente navegador    | Frecuentemente servidor     |
| Datos          | APIs, habitualmente JSON    | HTML generado por servidor  |
| Experiencia    | Interacciones fluidas       | Navegación tradicional      |
| Complejidad    | Mayor gestión en frontend   | Puede ser menor en frontend |

Hay que aclarar que no todas las MPA generan HTML en el servidor ni todas las SPA hacen absolutamente todo en el navegador. Existen arquitecturas híbridas.

## **5. ¿Qué aplicaciones utilizan SPA?**

[How to Create a New Gmail Account: Step-by-Step Guide (2026)](https://images.openai.com/static-rsc-4/FRLJ_7DJl3fEXlcoBZ--FBJfargnDwQuZxnRFCYpRuYRkloiX8HmcAWuOKHZfJQTgviuPS0w4GmQURS0j-0Bii7tK6n0Yks7KbzHAIiT-wMWJI5XpBOmw1pgrQcLFay9c7A5A81GuQuPJ__1iLhyzaljDtyQ4rWFfTTzLM51DEo?purpose=inline)

**Gmail**

Navegación entre correos, carpetas y mensajes sin recargar toda la aplicación.

[How to Toggle Trello Views: Calendar, Table, Timeline & More](https://images.openai.com/static-rsc-4/pgl9LoweeNBAXG9ERyT8XerBgmfMxl0o2qqg6ZgrYlKNglXXkWz_ditacYWYcjD8EbhuiRTT80N_sZ1HoPRZqHWoX66yVsF9SeFqXNWddhnSNe1EybjEY70QtDcSDCDcZ_ZpU_gqChEA9xfD-MBGjUWnh-Ve4eB_4jNvFjyRBcE?purpose=inline)

**Trello**

Interacción dinámica con tarjetas, tableros y listas.

[Top 5 Travel Apps Every Indian Should Download](https://images.openai.com/static-rsc-4/lQ3kLLgyEpQAOQGdvG8HT3ufdODou1nBimIjbabrsU0zmFeGVeB9JrauILycDkau1jw_hgBTiPADRyn-Z8GBia7z1o9c7z5bkHk-NT1orESUSwiWf76S9q5aJR_ec4UIevipiLMwjU69ylrPalbGkxTwXSxqG3g3QJ6b3HY-FW0?purpose=inline)

**Google Maps**

Actualización dinámica del mapa y sus elementos.

[Spotify revamps its UI on desktop and web clients](https://images.openai.com/static-rsc-4/w424fmofeeCMvpGRKMvLeezdJXM2xHCFyzfAsw9K86yiVKKpIyPaPLcMhDyiK7HexB-mhODFj3Zx3ArZaQUAnljY-xhx0gnExcUUmilq9gFVKBpv4u8ZBmxtvfHm7RVSz_R9S5pc4O26iZvz62zVKXtUdK_v02cpV1jrcQxeWP4?purpose=inline)

**Spotify**

Interfaz dinámica para navegar por música y listas.

## **6. ¿Cuáles son las desventajas de una SPA?**

No necesariamente son mejores para todos los proyectos.

- **SEO:** puede requerir trabajo adicional para que los buscadores indexen correctamente el contenido, especialmente si depende del renderizado en el navegador.
- **Carga inicial:** suele necesitar descargar JavaScript antes de mostrar la aplicación completamente.
- **Complejidad:** el frontend debe gestionar navegación, estado, autenticación, errores y sincronización de datos.
- **Seguridad:** nunca se debe confiar en las validaciones del frontend; el backend debe validar y autorizar las operaciones.

Por estas razones existen alternativas como SSR (Server-Side Rendering) y frameworks como Next.js, que permiten combinar renderizado en servidor y funcionalidades SPA.

## **7. ¿Qué deberías aprender para desarrollar una SPA?**

Considerando el stack de desarrollo web que venís estudiando, el recorrido lógico sería:

1. **JavaScript:** DOM, eventos, Fetch API, Promises, async/await y módulos.
2. **React:** componentes, props, state, hooks y ciclo de vida.
3. **React Router:** navegación entre páginas sin recargar el documento.
4. **Consumo de APIs:** conectar React con tu backend Express.
5. **Gestión de estado:** Context API, Zustand o Redux cuando el proyecto lo requiera.
6. **Autenticación:** sesiones, cookies, JWT y protección de rutas.

**Una idea fundamental:** una SPA no es un framework ni una tecnología específica. Es un patrón arquitectónico para construir aplicaciones web. React es una herramienta que permite implementarlo, pero también podrías desarrollar una SPA utilizando JavaScript vanilla.

De hecho, comprender cómo funciona una SPA antes de utilizar React te ayuda a entender qué problemas intenta resolver React y por qué se convirtió en una herramienta tan utilizada en el desarrollo frontend.

## [Por que las SPA?](https://fullstackopen.com/es/part0/fundamentos_de_las_aplicaciones_web#aplicacion-de-una-sola-pagina)