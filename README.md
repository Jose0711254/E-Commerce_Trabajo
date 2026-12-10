# GameShop DAW — Tienda Web de Videojuegos

Aplicación web de comercio electrónico desarrollada con **React**, **TypeScript** y **Bootstrap 5** (sobre **Vite**), pensada como práctica de Desarrollo Web en Entorno Cliente (DWEC — 1.ª Evaluación) y con base escalable para un futuro proyecto de ciclo.

---

## 🛠️ Tecnologías utilizadas

- **React**: Construcción de la interfaz mediante componentes y gestión del estado de navegación y carrito.
- **TypeScript**: Tipado estático de datos (`Producto`, `ItemCarrito`, `PaginaActual`) y props entre componentes.
- **Bootstrap 5**: Maquetación responsive, rejilla, tablas, botones y componentes base.
- **CSS personalizado (`src/App.css`)**: Estilos propios, modo oscuro y ajustes visuales de la interfaz.
- **Vite**: Entorno de desarrollo rápido y empaquetado de la aplicación.
- **Node.js y npm**: Entorno de ejecución y gestor de paquetes para instalar dependencias y lanzar los scripts del proyecto.

---

## 🚀 Funcionalidades principales

- **Página principal (`Inicio`)**:
  - Presentación de la tienda, información de contacto (dirección ficticia, teléfono y correo) y acceso a redes sociales mediante logotipos.
  - Selección de productos destacados para mostrar en portada.
- **Catálogo de productos (`Productos`)**:
  - Visualización de productos disponibles con paginación para facilitar la navegación.
  - Búsqueda por texto filtrando coincidencias en el nombre o en la descripción de los productos.
- **Detalle de producto (`Detalle`)**:
  - Ficha completa con imagen, título, precio, descripción y atributos específicos del producto, junto con el botón para añadirlo al carrito.
- **Carrito de compra (`Carrito`)**:
  - Listado de artículos seleccionados con control para incrementar o disminuir cantidades.
  - Eliminación individual de productos, opción para vaciar el carrito completo y cálculo automático de unidades y precio total.
  - Simulación de finalización de compra con retroalimentación visual integrada en la interfaz.

---

## 🎮 Ejecución de la Aplicación Web
Para iniciar la aplicación en entorno local, deben ejecutarse los siguientes comandos desde la raíz del proyecto:

```bash
npm install
npm run dev

Si no funciona el npm run dev, se debe ejecutar npm.cmd run dev



## 📁 Arquitectura y organización del proyecto

Los datos de catálogo y los recursos gráficos residen dentro del propio proyecto (sin depender de un backend externo en esta fase)[cite: 7]:

```text
├── public/                 # Archivos estáticos públicos
├── src/
│   ├── assets/             # Imágenes y recursos multimedia de los productos
│   ├── components/
│   │   ├── Navbar.tsx      # Barra de navegación y contador de unidades del carrito
│   │   ├── Inicio.tsx      # Página principal, destacados y bloque de contacto
│   │   ├── Producto.tsx    # Catálogo con búsqueda y paginación
│   │   ├── Detalle.tsx     # Vista detallada de un producto
│   │   └── Carrito.tsx     # Gestión del carrito y simulación de pedido
│   ├── data/
│   │   └── productos.json  # Catálogo de productos en formato JSON
│   ├── App.tsx             # Estado global, navegación, carrito y avisos flotantes
│   ├── App.css             # Estilos personalizados, modo oscuro y componentes
│   ├── main.tsx            # Punto de entrada de React y carga de estilos
│   └── types.ts            # Interfaces y tipos de TypeScript
├── index.html              # Plantilla HTML principal
├── package.json            # Dependencias y scripts de NPM
├── tsconfig.json           # Configuración del compilador de TypeScript
└── README.md               # Documentación del proyecto