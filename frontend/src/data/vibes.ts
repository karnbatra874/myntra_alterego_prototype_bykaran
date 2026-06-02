export interface Vibe {
  id: string;
  emoji: string;
  name: string;
  desc: string;
}

export const VIBES: Vibe[] = [
  {
    id: 'ap-dhillon',
    emoji: '🎵',
    name: 'Dhillon Core',
    desc: 'Brown Munde drip · Street luxury',
  },
  {
    id: 'korean-minimal',
    emoji: '☕',
    name: 'Indie Aesthetic',
    desc: 'Korean minimal · Bandra brunch',
  },
  {
    id: 'old-money',
    emoji: '💎',
    name: 'Corporate Royalty',
    desc: 'Boardroom sharp · Quiet luxury',
  },
  {
    id: 'mumbai-streets',
    emoji: '🦇',
    name: 'Desi Goth',
    desc: 'Dark palette · Local edge',
  },
];

export const DEFAULT_VIBE_ID = 'ap-dhillon';
