import type { Request, Response } from 'express';
import { MOCK_STYLE_EXTRACTION } from '../data/mocks.js';

const SOURCE_MAP = {
  selfie: 'selfie',
  instagram: 'instagram',
  pinterest: 'pinterest',
} as const;

type StyleSource = keyof typeof SOURCE_MAP;

interface ExtractStyleBody {
  source?: string;
  url?: string;
  vibeId?: string;
}

export function extractStyle(req: Request, res: Response): void {
  const { source = 'instagram', url, vibeId } =
    (req.body as ExtractStyleBody) ?? {};

  const normalizedSource =
    source in SOURCE_MAP
      ? SOURCE_MAP[source as StyleSource]
      : MOCK_STYLE_EXTRACTION.source;

  res.status(200).json({
    ...MOCK_STYLE_EXTRACTION,
    source: normalizedSource,
    timestamp: new Date().toISOString(),
    request: {
      url: url ?? null,
      vibeId: vibeId ?? MOCK_STYLE_EXTRACTION.anchor.id,
      processingMs: 380 + Math.floor(Math.random() * 220),
    },
  });
}
