import { Router } from 'express';
import analyzeSelfieRoutes from './analyzeSelfieRoutes.js';
import extractStyleRoutes from './extractStyleRoutes.js';
import lookbookRoutes from './lookbookRoutes.js';
import recommendRoutes from './recommendRoutes.js';

const apiRouter = Router();

apiRouter.use('/analyze-selfie', analyzeSelfieRoutes);
apiRouter.use('/extract-style', extractStyleRoutes);
apiRouter.use(lookbookRoutes);
apiRouter.use(recommendRoutes);

export default apiRouter;
