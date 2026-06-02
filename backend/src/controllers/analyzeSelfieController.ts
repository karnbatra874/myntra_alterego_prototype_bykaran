import type { Request, Response } from 'express';
import { MOCK_SELFIE_ANALYSIS } from '../data/mocks.js';

interface AnalyzeSelfieBody {
  imageUrl?: string;
  imageBase64?: string;
  source?: string;
}

export function analyzeSelfie(req: Request, res: Response): void {
  const { imageUrl, imageBase64, source = 'selfie' } =
    (req.body as AnalyzeSelfieBody) ?? {};

  res.status(200).json({
    ...MOCK_SELFIE_ANALYSIS,
    timestamp: new Date().toISOString(),
    request: {
      source,
      hasImage: Boolean(imageUrl || imageBase64),
      processingMs: 420 + Math.floor(Math.random() * 180),
    },
  });
}
