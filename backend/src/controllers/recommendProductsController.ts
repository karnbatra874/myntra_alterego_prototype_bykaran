import type { Request, Response } from 'express';
import { MOCK_LOOKBOOK, MOCK_PRODUCT_RECOMMENDATIONS } from '../data/mocks.js';

export function recommendProducts(req: Request, res: Response): void {
  const {
    lookbookId = MOCK_LOOKBOOK.lookbookId,
    limit = '10',
    inLookbookOnly,
  } = req.query;

  const max = Math.min(Number(limit) || 10, 20);
  let products = [...MOCK_PRODUCT_RECOMMENDATIONS.products];

  if (inLookbookOnly === 'true') {
    products = products.filter((p) => p.inLookbook);
  }

  res.status(200).json({
    ...MOCK_PRODUCT_RECOMMENDATIONS,
    lookbookId: String(lookbookId),
    timestamp: new Date().toISOString(),
    totalResults: products.length,
    products: products.slice(0, max),
    request: {
      limit: max,
      inLookbookOnly: inLookbookOnly === 'true',
      processingMs: 190 + Math.floor(Math.random() * 110),
    },
  });
}
