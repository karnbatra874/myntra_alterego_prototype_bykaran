import { useEffect, useRef, useState } from 'react';
import type { AgentIconState } from '../data/loadingAgents';

export interface AgentStepState {
  icon: string;
  iconState: AgentIconState;
  detail: string;
  detailActive: boolean;
  detailIsHtml: boolean;
}

export function createInitialAgents(
  vibeName: string,
  eventPendingLine: string,
): AgentStepState[] {
  return [
    {
      icon: '✓',
      iconState: 'done',
      detail: 'Athletic build · Oval face · Warm undertone · Size M',
      detailActive: false,
      detailIsHtml: false,
    },
    {
      icon: '⟳',
      iconState: 'active',
      detail: `Extracting silhouette cues from ${vibeName}...`,
      detailActive: true,
      detailIsHtml: true,
    },
    {
      icon: '—',
      iconState: 'idle',
      detail: 'Pending — matching Myntra inventory',
      detailActive: false,
      detailIsHtml: false,
    },
    {
      icon: '—',
      iconState: 'idle',
      detail: `Pending — ${eventPendingLine}`,
      detailActive: false,
      detailIsHtml: false,
    },
  ];
}

export function useLoadingAnimation(
  resetKey: number,
  vibeName: string,
  budget: number,
  eventPendingLine: string,
  eventMergedLine: string,
  onComplete: () => void,
) {
  const [progress, setProgress] = useState(38);
  const [agents, setAgents] = useState(() =>
    createInitialAgents(vibeName, eventPendingLine),
  );
  const phaseRef = useRef(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    phaseRef.current = 1;
    setProgress(38);
    setAgents(createInitialAgents(vibeName, eventPendingLine));

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setProgress((pct) => {
        const next = Math.min(pct + Math.floor(Math.random() * 8 + 3), 100);

        if (next >= 58 && phaseRef.current === 1) {
          phaseRef.current = 2;
          setAgents((prev) => {
            const nextAgents = [...prev];
            nextAgents[1] = {
              icon: '✓',
              iconState: 'done',
              detail: `${vibeName} silhouette cues extracted`,
              detailActive: false,
              detailIsHtml: false,
            };
            nextAgents[2] = {
              icon: '⟳',
              iconState: 'active',
              detail: 'Scanning 12,000 Myntra products...',
              detailActive: true,
              detailIsHtml: true,
            };
            return nextAgents;
          });
        }

        if (next >= 80 && phaseRef.current === 2) {
          phaseRef.current = 3;
          setAgents((prev) => {
            const nextAgents = [...prev];
            nextAgents[2] = {
              icon: '✓',
              iconState: 'done',
              detail: '12,000 products scanned',
              detailActive: false,
              detailIsHtml: false,
            };
            nextAgents[3] = {
              icon: '⟳',
              iconState: 'active',
              detail: 'Merging style DNA + event context + budget...',
              detailActive: true,
              detailIsHtml: true,
            };
            return nextAgents;
          });
        }

        if (next >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          setAgents((prev) => {
            const nextAgents = [...prev];
            nextAgents[3] = {
              icon: '✓',
              iconState: 'done',
              detail: `${eventMergedLine} merged`,
              detailActive: false,
              detailIsHtml: false,
            };
            return nextAgents;
          });
          setTimeout(() => onCompleteRef.current(), 700);
        }

        return next;
      });
    }, 280);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [resetKey, vibeName, budget, eventPendingLine, eventMergedLine]);

  return { progress, agents };
}
