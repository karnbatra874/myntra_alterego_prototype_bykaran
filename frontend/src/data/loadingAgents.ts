export type AgentIconState = 'done' | 'active' | 'idle';

export interface LoadingAgent {
  id: string;
  title: string;
  doneDetail: string;
  pendingDetail: string;
  activeDetailHtml: string;
}

export const LOADING_AGENTS: LoadingAgent[] = [
  {
    id: 'style-dna',
    title: 'Style DNA Agent',
    doneDetail: 'Athletic build · Oval face · Warm undertone · Size M',
    pendingDetail: 'Athletic build · Oval face · Warm undertone · Size M',
    activeDetailHtml: 'Athletic build · Oval face · Warm undertone · Size M',
  },
  {
    id: 'cultural',
    title: 'Cultural Anchor Agent',
    doneDetail: 'AP Dhillon silhouette cues extracted',
    pendingDetail: 'Pending — cultural anchor',
    activeDetailHtml: '<span class="pulse-dot"></span>Extracting silhouette cues from AP Dhillon...',
  },
  {
    id: 'drip',
    title: 'Drip Deconstruction Agent',
    doneDetail: '12,000 products scanned',
    pendingDetail: 'Pending — matching Myntra inventory',
    activeDetailHtml: '<span class="pulse-dot"></span>Scanning 12,000 Myntra products...',
  },
  {
    id: 'event',
    title: 'Event Context Agent',
    doneDetail: 'Farewell · evening · outdoor · ₹5000 merged',
    pendingDetail: 'Pending — farewell · evening · outdoor · ₹5000',
    activeDetailHtml: '<span class="pulse-dot"></span>Merging style DNA + event context + budget...',
  },
];

export const LOADING_SUBTITLE = '4 agents · College farewell · AP Dhillon anchor';
