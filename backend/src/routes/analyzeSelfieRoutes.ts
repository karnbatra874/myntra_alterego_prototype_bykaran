import { Router } from 'express';
import { analyzeSelfie } from '../controllers/analyzeSelfieController.js';

const router = Router();

router.post('/', analyzeSelfie);

export default router;
