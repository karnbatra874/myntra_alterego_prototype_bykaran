import { Router } from 'express';
import { extractStyle } from '../controllers/extractStyleController.js';

const router = Router();

router.post('/', extractStyle);

export default router;
