export const SCREEN_COUNT = 5;

export const SCREEN_LABELS = [
  '01 — CURRENT MYNTRA (Problem)',
  '02 — AlterEgo Input (event-first + 3 upload sources)',
  '03 — AI Processing (4 agents running)',
  '04 — Lookbook (why this works for YOU + before/after)',
  '05 — Cart (AI sizing + returns + AOV headline)',
] as const;

export const SCREEN_PATHS = [
  '/myntra',
  '/input',
  '/loading',
  '/lookbook',
  '/cart',
] as const;

export type ScreenPath = (typeof SCREEN_PATHS)[number];

export function screenIndexFromPath(pathname: string): number {
  const idx = SCREEN_PATHS.indexOf(pathname as ScreenPath);
  return idx >= 0 ? idx : 0;
}

export function pathFromScreenIndex(index: number): ScreenPath {
  return SCREEN_PATHS[Math.max(0, Math.min(index, SCREEN_COUNT - 1))];
}
