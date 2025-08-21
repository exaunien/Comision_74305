import express from 'express';
import {
    getAllCarts,
    getCartById,
    createEmptyCart,
    addProductToCart,
    updateCart,
    delCartByPid,
    delCart,
} from '../controllers/Cart.controller.js';

//enrutador
const router = express.Router();

router.get('/', getAllCarts);
router.get('/:cid', getCartById);
router.post('/', createEmptyCart);
router.put('/:cid/products/:pid', addProductToCart);
router.put('/:cid', updateCart);
router.delete('/:cid/products/:pid', delCartByPid);
router.delete('/:cid', delCart);

export default router;
