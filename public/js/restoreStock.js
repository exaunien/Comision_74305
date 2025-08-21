import Product from '../models/Product.js';

export const restaurarStockDeProducto = async (cart) => {
    for (const item of cart.products) {
        const producto = await Product.findById(item.product);
        if (producto) {
            producto.stock += item.quantity;
            await producto.save();
        }
    }
};
