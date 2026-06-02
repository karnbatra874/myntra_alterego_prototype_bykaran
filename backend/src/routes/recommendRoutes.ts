import { Router } from 'express';
import { recommendProducts } from '../controllers/recommendProductsController.js';

const router = Router();

router.get('/recommend-products', recommendProducts);

export default router;
