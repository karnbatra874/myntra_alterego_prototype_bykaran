export const BUDGET_MIN = 2000;
export const BUDGET_MAX = 100_000;
export const BUDGET_STEP = 1000;
export const DEFAULT_BUDGET = 5000;

export interface UserEvent {
  icon: string;
  title: string;
  /** Venue, lighting, dress code, time — free text */
  details: string;
}

export const DEFAULT_EVENT: UserEvent = {
  icon: '🎓',
  title: 'College Farewell',
  details: 'Outdoor venue · Evening · semi-formal',
};

/** @deprecated use DEFAULT_EVENT */
export const PRIMARY_EVENT = {
  ...DEFAULT_EVENT,
  pill: 'Active',
} as const;

export const EVENT_PRESETS: UserEvent[] = [
  DEFAULT_EVENT,
  {
    icon: '💒',
    title: "Friend's Wedding",
    details: 'Indoor · Heavy lighting · formal dress code',
  },
  {
    icon: '🏢',
    title: 'Office Party',
    details: 'Indoor · Evening · smart casual · AC venue',
  },
  {
    icon: '🎵',
    title: 'Concert Night',
    details: 'Outdoor · Night · bold streetwear · standing crowd',
  },
  {
    icon: '☀️',
    title: 'Brunch Date',
    details: 'Outdoor · Daylight · light layers · relaxed fit',
  },
];

export function formatEventMeta(details: string, budget: number): string {
  const line = details.trim() || 'Describe venue, lighting & dress code';
  return `${line} · Budget ₹${budget.toLocaleString('en-IN')}`;
}

export function eventSummaryForAgents(event: UserEvent, budget: number): string {
  const title = event.title.trim() || 'Your event';
  const short =
    event.details.trim().length > 48
      ? `${event.details.trim().slice(0, 45)}…`
      : event.details.trim();
  const ctx = short ? `${title} · ${short}` : title;
  return `${ctx} · ₹${budget.toLocaleString('en-IN')}`;
}
