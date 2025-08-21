import express from 'express';
import {
    getProducts,
    getProductById,
    createProduct,
    updateProductById,
    deleteProduct,
} from '../controllers/Product.controller.js';

//enrutador
const router = express.Router();

//rutas peticiones http
router.get('/', getProducts);
router.get('/:pid', getProductById);
router.post('/', createProduct);
router.put('/:pid', updateProductById);
router.delete('/:pid', deleteProduct);

export default router;
