import Product from '../../src/models/Product.models.js';

export const validarProduct = async (productId) => {
    const product = await Product.findById(productId);
    if (!product) throw new Error('Producto no encontrado');

    if (!product.status || product.stock <= 0) {
        throw new Error('Producto no disponible');
    }

    product.stock -= 1;
    if (product.stock === 0) product.status = false;

    await product.save();
    return product;
};
