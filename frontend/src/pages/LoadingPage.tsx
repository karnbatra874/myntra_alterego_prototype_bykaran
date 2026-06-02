import { useCallback, useEffect, useMemo } from 'react';
import { AlterEgoWordmark } from '../components/AlterEgoWordmark';
import { PulseDot } from '../components/PulseDot';
import { fetchGenerateLookbook } from '../api/alterego';
import { eventSummaryForAgents } from '../data/event';
import { LOADING_AGENTS } from '../data/loadingAgents';
import { VIBES } from '../data/vibes';
import { useAlterEgo } from '../context/AlterEgoContext';
import { useLoadingAnimation } from '../hooks/useLoadingAnimation';

function AgentDetail({
  detail,
  detailActive,
  detailIsHtml,
}: {
  detail: string;
  detailActive: boolean;
  detailIsHtml: boolean;
}) {
  if (detailIsHtml && detailActive) {
    return (
      <div className="ae-step-detail active">
        <PulseDot />
        {detail}
      </div>
    );
  }

  return (
    <div className={`ae-step-detail${detailActive ? ' active' : ''}`}>
      {detail}
    </div>
  );
}

export function LoadingPage() {
  const {
    goTo,
    loadingKey,
    selectedVibeId,
    budget,
    event,
    setLookbookApiTotal,
  } = useAlterEgo();

  const selectedVibe = VIBES.find((v) => v.id === selectedVibeId) ?? VIBES[0];
  const eventLine = useMemo(
    () => eventSummaryForAgents(event, budget),
    [event, budget],
  );
  const loadingSubtitle = `4 agents · ${event.title || 'Your event'} · ${selectedVibe.name} anchor`;

  const onComplete = useCallback(() => {
    goTo(3);
  }, [goTo]);

  const { progress, agents } = useLoadingAnimation(
    loadingKey,
    selectedVibe.name,
    budget,
    eventLine,
    eventLine,
    onComplete,
  );

  useEffect(() => {
    let cancelled = false;

    fetchGenerateLookbook({
      vibeId: selectedVibeId,
      budget,
      eventTitle: event.title,
      eventDetails: event.details,
    })
      .then((data) => {
        if (!cancelled && data?.meta?.totalPrice != null) {
          setLookbookApiTotal(data.meta.totalPrice);
        }
      })
      .catch(() => {
        /* mock UI still works offline */
      });

    return () => {
      cancelled = true;
    };
  }, [loadingKey, selectedVibeId, budget, event.title, event.details, setLookbookApiTotal]);

  return (
    <div className="screen active">
      <div className="ae-loading">
        <AlterEgoWordmark size="loading" />
        <div className="ae-load-subtitle">{loadingSubtitle}</div>
        <div className="ae-load-steps">
          {LOADING_AGENTS.map((agent, i) => {
            const state = agents[i];
            return (
              <div key={agent.id} className="ae-load-step">
                <div className={`ae-step-icon ${state.iconState}`}>
                  {state.icon}
                </div>
                <div className="ae-step-texts">
                  <div className="ae-step-title">{agent.title}</div>
                  <AgentDetail
                    detail={state.detail}
                    detailActive={state.detailActive}
                    detailIsHtml={state.detailIsHtml}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="ae-progress-bar">
          <div className="ae-progress-track">
            <div
              className="ae-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="ae-progress-label">{progress}%</div>
        </div>
      </div>
    </div>
  );
}
