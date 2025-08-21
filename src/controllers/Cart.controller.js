import Cart from '../models/Cart.models.js';
import Product from '../models/Product.models.js';
import { validarProduct } from '../../public/js/validarProduct.js';
import mongoose from 'mongoose';
import { isValidObjectId } from 'mongoose';

//listar todos los carritos
export const getAllCarts = async (req, res) => {
    try {
        const carts = await Cart.find().populate('products.product');
        console.log(`[GET] ${carts.length} carritos encontrados`);
        res.status(200).json(carts);
    } catch (error) {
        console.error(`[ERROR][GET]`, error);
        res.status(500).json({ error: 'Error al obtener los carritos' });
    }
};

// Obtener un carrito por cid
export const getCartById = async (req, res) => {
    const { cid } = req.params;

    if (!mongoose.Types.ObjectId.isValid(cid)) {
        console.warn(`ObjectId inválido: ${cid}`);
        return res.status(400).json({ error: 'ID de carrito inválido' });
    }

    try {
        const cart = await Cart.findById(cid).populate('products.product');

        if (!cart) {
            console.info(`[INFO][GET] Carrito no encontrado: ${cid}`);
            return res.status(404).json({ error: 'Carrito no encontrado' });
        }

        console.log(`Carrito ${cid} recuperado`);
        res.status(200).json(cart);
    } catch (error) {
        console.error(`[ERROR][GET]`, error);
        res.status(500).json({ error: 'Error al obtener el carrito' });
    }
};

// Crear un nuevo carrito vacio
export const createEmptyCart = async (req, res) => {
    try {
        const newCart = await Cart.create({ products: [] });
        console.log(`Carrito vacío creado con ID: ${newCart._id}`);
        res.status(201).json(newCart);
    } catch (error) {
        console.error(`[ERROR][CREATE]`, error);
        res.status(500).json({ error: 'Error al crear el carrito vacío' });
    }
};

// Agregar un producto al carrito
export const addProductToCart = async (req, res) => {
    const { cid, pid } = req.params;

    if (!isValidObjectId(cid) || !isValidObjectId(pid)) {
        return res.status(400).json({ error: 'ID inválido' });
    }

    try {
        const product = await validarProduct(pid);
        const cart = await Cart.findById(cid);
        if (!cart)
            return res.status(404).json({ error: 'Carrito no encontrado' });

        const item = cart.products.find((p) => p.product.equals(pid));
        if (item) {
            item.quantity += 1;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        await cart.save();
        res.status(200).json(cart);
    } catch (err) {
        console.warn(`[BLOCKED][PUT] ${err.message}`);
        res.status(403).json({ error: err.message });
    }
};

// Actualizar un carrito con productos

export const updateCart = async (req, res) => {
    try {
        const { cid } = req.params;
        const productos = req.body;

        if (!isValidObjectId(cid)) {
            return res.status(400).json({ error: 'ID de carrito inválido' });
        }

        if (!Array.isArray(productos)) {
            return res
                .status(400)
                .json({ error: 'Se esperaba un array de productos' });
        }

        const carrito = await Cart.findById(cid);
        if (!carrito) {
            return res.status(404).json({ error: 'Carrito no encontrado' });
        }

        for (const item of productos) {
            const { productId, quantity } = item;

            if (
                !isValidObjectId(productId) ||
                typeof quantity !== 'number' ||
                quantity < 1
            ) {
                console.warn('[WARN] Producto inválido:', item);
                continue;
            }

            const producto = await Product.findById(productId);
            if (!producto || producto.stock < quantity) {
                console.warn(
                    '[WARN] Producto no encontrado o sin stock suficiente:',
                    productId
                );
                continue;
            }

            // Descontar stock
            producto.stock -= quantity;
            await producto.save();

            // Buscar si ya existe en el carrito
            const index = carrito.products.findIndex(
                (p) => p.product.toString() === productId
            );

            if (index !== -1) {
                // Ya existe → actualizar quantity
                carrito.products[index].quantity += quantity;
            } else {
                // Nuevo producto → agregar
                carrito.products.push({ product: productId, quantity });
            }
        }

        await carrito.save();

        const carritoActualizado = await Cart.findById(cid).populate(
            'products.product'
        );

        res.status(200).json({ carrito: carritoActualizado });
    } catch (error) {
        console.error('[ERROR] updateCart:', error);
        res.status(500).json({ error: 'Error al actualizar el carrito' });
    }
};

// Eliminar del carrito un producto determinado
export const delCartByPid = async (req, res) => {
    const { cid, pid } = req.params;

    try {
        // Validar IDs
        if (
            !mongoose.Types.ObjectId.isValid(cid) ||
            !mongoose.Types.ObjectId.isValid(pid)
        ) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        // Buscar carrito
        const cart = await Cart.findById(cid);
        if (!cart) {
            return res.status(404).json({ error: 'Carrito no encontrado' });
        }

        // Verificar si el producto está en el carrito
        const productInCart = cart.products.find(
            (p) => p.product.toString() === pid.toString()
        );

        if (!productInCart) {
            return res
                .status(404)
                .json({ error: 'Producto no está en el carrito' });
        }

        // Eliminar el producto
        cart.products = cart.products.filter(
            (p) => p.product.toString() !== pid.toString()
        );

        // Restaurar stock del producto eliminado
        const producto = await Product.findById(pid);
        if (producto) {
            producto.stock += productInCart.quantity;
            await producto.save();
        }

        await cart.save();

        res.status(200).json({
            message: 'Producto eliminado del carrito',
            cart,
        });
    } catch (error) {
        console.error('Error en delCartByPid:', error.message);
        res.status(500).json({ error: error.message });
    }
};

export const delCart = async (req, res) => {
    const { cid } = req.params;

    try {
        if (!mongoose.Types.ObjectId.isValid(cid)) {
            return res.status(400).json({ error: 'ID de carrito inválido' });
        }

        const cart = await Cart.findById(cid);
        if (!cart) {
            return res.status(404).json({ error: 'Carrito no encontrado' });
        }
        // Validar si el carrito ya esta vacio

        if (!Array.isArray(cart.products) || cart.products.length === 0) {
            console.log('[DEBUG] Carrito ya está vacío o products no es array');
            return res.status(400).json({ error: 'El carrito ya está vacío' });
        }

        // Restaurar stock de productos
        for (const item of cart.products) {
            const producto = await Product.findById(item.product);
            if (producto) {
                producto.stock += item.quantity;
                await producto.save();
            }
        }

        // Vaciar el array de productos
        cart.products = [];
        console.log(
            '[DEBUG] Estado del carrito antes de guardar:',
            cart.products
        );
        await cart.save();

        await cart.save();

        res.status(200).json({
            message: 'Carrito vaciado correctamente',
            cart,
        });
    } catch (error) {
        console.error('[ERROR] vaciarCarrito:', error.message);
        res.status(500).json({ error: 'Error al vaciar el carrito' });
    }
};
