export interface LookbookApiResponse {
  success: boolean;
  lookbookId: string;
  styleAnchor: string;
  meta: {
    pieceCount: number;
    totalPrice: number;
    underBudget: boolean;
    budgetRemaining: number;
  };
}

export async function fetchGenerateLookbook(params: {
  vibeId: string;
  budget: number;
  eventId?: string;
  eventTitle?: string;
  eventDetails?: string;
}): Promise<LookbookApiResponse | null> {
  const search = new URLSearchParams({
    vibeId: params.vibeId,
    budget: String(params.budget),
    eventId: params.eventId ?? 'college-farewell',
  });
  if (params.eventTitle) search.set('eventTitle', params.eventTitle);
  if (params.eventDetails) search.set('eventDetails', params.eventDetails);

  try {
    const res = await fetch(`/api/generate-lookbook?${search}`);
    if (!res.ok) return null;
    return (await res.json()) as LookbookApiResponse;
  } catch {
    return null;
  }
}
