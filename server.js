import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './src/config/datadb.js';
import productRoutes from './src/routes/Product.routes.js';
import cartRoutes from './src/routes/Cart.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

dotenv.config();
app.use(express.json());

// Configuracion de rutas de archivos estáticos
app.use('/static', express.static(path.join(__dirname, 'public')));

// Rutas
app.use('/api/products', productRoutes);
app.use('/api/carts', cartRoutes);
console.log('[DEBUG] Router de carritos montado en /api/carts');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    // Conectar a la base de datos
    await connectDB();
    // Iniciar el servidor
    app.listen(PORT, () =>
        console.log(`Servidor escuchando en http://localhost:${PORT}`)
    );
};

startServer();
