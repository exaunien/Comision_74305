# 🛒 Backend I Comision 74305 - Node.js + Express + MongoDB

## Jorge Albariño

Sistema backend robusto para la gestión de carritos y productos, persistencia en MongoDB

---

## 🚀 Instalación

1.  Cloná el repositorio:

        git clone https://https://github.com/exaunien/Comision_74305

        2. Instala las dependencias

        ```bash
        npm install

        3. Configura las variables de entorno
        MONGO_URL=mongodb://localhost:27017/Servidor
        PORT=8080

        4. Inicia el servidor
        ```bash
        npm run dev

    📦 comisión_74305/
    ├── 📁 public/ # Archivos estáticos
    │ ├── 📁 img/ # Imágenes (logos, íconos, etc.)
    │ ├── 📁 css/ # Estilos (main.css, etc.)
    │ └── 📁 js/ # Scripts frontend (si aplica)
    │
    ├── 📁 src/ # Lógica backend
    │ ├── 📁 config/ # Conexión a MongoDB y .env
    │ ├── 📁 controllers/ # Lógica de negocio
    │ ├── 📁 models/ # Esquemas de MongoDB
    │ └── 📁 routes/ # Endpoints RESTful
    │
    ├── 📄 .env # Variables de entorno
    ├── 📄 package.json # Dependencias y scripts
    ├── 📄 README.md # Documentación del proyecto
    └── 📄 server.js # Punto de entrada del servidor

ENDPOINTS

-   **Productos**

    -   `GET /api/products` - Obtener todos los productos
    -   `GET /api/products/:pid` - Obtener un producto por ID
    -   `POST /api/products` - Crear un nuevo producto
    -   `PUT /api/products/:pid` - Actualizar un producto por ID
    -   `DELETE /api/products/:pid` - Eliminar un producto por ID

-   **Carritos**
-   `GET /api/carts` - Obtener todos los carritos
-   `GET /api/carts/:cid` - Obtener un carrito por ID
-   `POST /api/carts` - Crear un nuevo carrito
-   `PUT /api/carts/:cid/products/:pid` - Agregar un producto a un carrito
-   `PUT /api/carts/:cid` - Actualizar un carrito por ID
-   `DELETE /api/carts/:cid/products/:pid` - Eliminar un producto de un carrito
-   `DELETE /api/carts/:cid` - Eliminar un carrito por ID
