export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export interface CartItem {
  id: string;
  emoji: string;
  brand: string;
  name: string;
  size: string;
  sizeAi: string;
  price: number;
  stockStatus: StockStatus;
  substituteName?: string;
}

export const CART_ITEMS: CartItem[] = [
  {
    id: 'bomber',
    emoji: '🧥',
    brand: 'H&M',
    name: 'Black Bomber Jacket',
    size: 'Black · AI-fitted',
    sizeAi: 'Size M · 92% confidence · ↓ return risk',
    price: 1499,
    stockStatus: 'in_stock',
  },
  {
    id: 'tee',
    emoji: '👕',
    brand: 'Roadster',
    name: 'Washed Graphic Tee',
    size: 'Charcoal · AI-fitted',
    sizeAi: 'Size M · 95% confidence · ↓ return risk',
    price: 699,
    stockStatus: 'in_stock',
  },
  {
    id: 'cargo',
    emoji: '👖',
    brand: 'Snitch',
    name: 'Baggy Cargo Pants',
    size: 'Olive · AI-fitted',
    sizeAi: 'Size 30 · 89% confidence · ↓ return risk',
    price: 1199,
    stockStatus: 'low_stock',
  },
  {
    id: 'sneakers',
    emoji: '👟',
    brand: 'Puma',
    name: 'Suede Classic Sneakers',
    size: 'Black/White · AI-fitted',
    sizeAi: 'Size UK 9 · 91% confidence · ↓ return risk',
    price: 1299,
    stockStatus: 'out_of_stock',
    substituteName: 'Puma Smash v2 (UK 9 in stock)',
  },
];

export const CART_ITEM_COUNT = CART_ITEMS.length;

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => {
    if (item.stockStatus === 'out_of_stock') return sum;
    return sum + item.price;
  }, 0);
}

export const RETURN_STATS = {
  returnRate: '↓ 22% lower than avg',
  costSaved: '₹180 per order',
} as const;

export const REV_BANNER_BEFORE = 1500;
