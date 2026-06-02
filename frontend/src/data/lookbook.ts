export const LOOKBOOK_TABS = ['This Look', 'Weekend', 'Budget', 'Premium'] as const;

export const WHY_ROWS = [
  { text: 'Oversized jacket ', highlight: 'balances your shoulder width' },
  { text: 'Wide-leg pants ', highlight: 'add height', suffix: ' for your 5\'9" frame' },
  { text: 'Dark palette ', highlight: 'works with your warm undertone' },
  { text: 'Chunky sole ', highlight: 'complements oval face shape' },
  { text: 'All pieces sized ', highlight: 'Medium — 92% confidence' },
] as const;

export const DNA_PILLS_BY_VIBE: Record<string, string[]> = {
  'ap-dhillon':      ['Oversized Silhouette', 'Dark Palette', 'Chunky Sole', 'Brown Munde Drip'],
  'korean-minimal':  ['Clean Lines', 'Tonal Neutrals', 'Low Profile', 'Indie Texture'],
  'old-money':       ['Tailored Fit', 'Boardroom Palette', 'Classic Layer', 'Quiet Luxury'],
  'mumbai-streets':  ['Dark Palette', 'Distressed Layer', 'Local Edge', 'Gothic Sole'],
};

export interface OutfitPiece {
  layerColor: string;
  emoji: string;
  category: string;
  brand: string;
  name: string;
  price: number;
  why: string;
}

export const OUTFIT_PIECES: OutfitPiece[] = [
  {
    layerColor: '#E3414C',
    emoji: '🧥',
    category: 'Outerwear',
    brand: 'H&M Oversized',
    name: 'Black Bomber Jacket',
    price: 1499,
    why: '"Generated from your intent + aesthetic constraints"',
  },
  {
    layerColor: '#222',
    emoji: '👕',
    category: 'Inner',
    brand: 'Roadster',
    name: 'Washed Graphic Tee',
    price: 699,
    why: '"Distressed print = street luxury"',
  },
  {
    layerColor: '#444',
    emoji: '👖',
    category: 'Bottomwear',
    brand: 'Snitch',
    name: 'Baggy Cargo Pants',
    price: 1199,
    why: '"Generated fit balance for your selected direction"',
  },
  {
    layerColor: '#888',
    emoji: '👟',
    category: 'Footwear',
    brand: 'Puma',
    name: 'Suede Classic Sneakers',
    price: 1299,
    why: '"Chunky without excess"',
  },
];

export const OUTFIT_TOTAL = OUTFIT_PIECES.reduce((sum, p) => sum + p.price, 0);

export const BEFORE_AFTER = {
  before: {
    tag: 'Before AlterEgo',
    emoji: '😐',
    avatarBg: '#F5F5F5',
    name: 'Generic shopper',
    items: ['Random shirt', 'Old jeans', 'White sneakers'],
    footer: '₹1,500 spent · 45 min browsing',
    footerBg: '#F9F9F9',
    footerColor: '#999',
  },
  after: {
    tag: 'After AlterEgo',
    emoji: '😎',
    avatarBg: '#E3414C22',
    name: 'Styled energy',
    items: ['Bomber + Cargo', 'Graphic Tee', 'Puma Suede'],
    footerBg: '#E3414C',
    footerColor: 'white',
  },
} as const;

export function lookbookInspiredLine(vibeName: string, eventTitle: string): string {
  return `Generated direction — ${vibeName} · Event — ${eventTitle}`;
}

export function lookbookMetaLine(budget: number, pieceCount: number): string {
  return `${pieceCount} pieces · Under ₹${budget.toLocaleString('en-IN')} · Built for you, specifically`;
}

export function lookbookSavesLine(budget: number, total: number): string {
  const remaining = budget - total;
  return remaining > 0 ? `saves ₹${remaining.toLocaleString('en-IN')}` : 'at budget limit';
}
