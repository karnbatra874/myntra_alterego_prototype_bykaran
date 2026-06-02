export type MyntraCategory = 'Men' | 'Topwear' | 'Bottomwear' | 'Footwear' | 'Formal';

export interface MyntraProduct {
  emoji: string;
  bg: string;
  brand: string;
  name: string;
  price: number;
  off: string;
  categories: MyntraCategory[];
}

export const MYNTRA_FILTERS: MyntraCategory[] = [
  'Men',
  'Topwear',
  'Bottomwear',
  'Footwear',
  'Formal',
];

export const MYNTRA_PRODUCTS: MyntraProduct[] = [
  {
    emoji: '👕',
    bg: '#F7F0E6',
    brand: 'H&M',
    name: 'Oversized Shirt',
    price: 999,
    off: '40% off',
    categories: ['Men', 'Topwear'],
  },
  {
    emoji: '👖',
    bg: '#EBF0F7',
    brand: 'Roadster',
    name: 'Slim Fit Jeans',
    price: 1299,
    off: '30% off',
    categories: ['Men', 'Bottomwear'],
  },
  {
    emoji: '👟',
    bg: '#F0EBF7',
    brand: 'Nike',
    name: 'Air Force Sneaker',
    price: 4999,
    off: '10% off',
    categories: ['Men', 'Footwear'],
  },
  {
    emoji: '🧥',
    bg: '#F7F0EB',
    brand: 'Jack & Jones',
    name: 'Bomber Jacket',
    price: 2499,
    off: '25% off',
    categories: ['Men', 'Formal', 'Topwear'],
  },
];

export function filterMyntraProducts(
  products: MyntraProduct[],
  activeFilter: MyntraCategory,
): MyntraProduct[] {
  if (activeFilter === 'Men') return products;
  return products.filter((p) => p.categories.includes(activeFilter));
}
