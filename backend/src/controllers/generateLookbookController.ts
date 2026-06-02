import type { Request, Response } from 'express';
import { MOCK_LOOKBOOK } from '../data/mocks.js';

export function generateLookbook(req: Request, res: Response): void {
  const {
    eventId = 'college-farewell',
    vibeId = 'ap-dhillon',
    budget = '5000',
    analysisId,
  } = req.query;

  res.status(200).json({
    ...MOCK_LOOKBOOK,
    timestamp: new Date().toISOString(),
    request: {
      eventId: String(eventId),
      vibeId: String(vibeId),
      budget: Number(budget),
      analysisId: analysisId ? String(analysisId) : null,
      agentsRun: 4,
      processingMs: 2800 + Math.floor(Math.random() * 400),
    },
  });
}
