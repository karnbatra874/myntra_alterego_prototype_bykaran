import { Router } from 'express';
import { generateLookbook } from '../controllers/generateLookbookController.js';

const router = Router();

router.get('/generate-lookbook', generateLookbook);

export default router;
