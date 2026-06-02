import { useMemo } from 'react';
import { useAlterEgo } from '../context/AlterEgoContext';
import { useVibeSelection } from '../hooks/useVibeSelection';
import {
  BEFORE_AFTER,
  DNA_PILLS_BY_VIBE,
  LOOKBOOK_TABS,
  lookbookInspiredLine,
  lookbookMetaLine,
  lookbookSavesLine,
  OUTFIT_PIECES,
  OUTFIT_TOTAL,
  WHY_ROWS,
} from '../data/lookbook';
import { formatInr } from '../utils/formatInr';

export function LookbookPage() {
  const {
    lookbookTab,
    setLookbookTab,
    goTo,
    regenerateLook,
    budget,
    lookbookApiTotal,
    event,
  } = useAlterEgo();
  const { selectedVibe } = useVibeSelection();

  const total = lookbookApiTotal ?? OUTFIT_TOTAL;
  const dnaPills =
    DNA_PILLS_BY_VIBE[selectedVibe.id] ?? DNA_PILLS_BY_VIBE['ap-dhillon'];
  const afterName = `${selectedVibe.name} energy`;

  const afterFooter = useMemo(
    () => `${formatInr(total)} spent · 3 min total`,
    [total],
  );

  const showMainLook = lookbookTab === 'This Look';

  return (
    <div className="screen active">
      <div className="ae-lb-header">
        <div className="ae-lb-header-row">
          <div>
            <div className="ae-lb-inspired">
              {lookbookInspiredLine(selectedVibe.name, event.title || 'Your event')}
            </div>
            <div className="ae-lb-title">YOUR GENERATED LOOKBOOK</div>
            <div className="ae-lb-meta">
              {lookbookMetaLine(budget, OUTFIT_PIECES.length)}
            </div>
          </div>
          <button
            type="button"
            className="ae-edit-anchor"
            onClick={() => goTo(1)}
          >
            ✏ Change direction
          </button>
        </div>
        <button type="button" className="ae-regenerate-btn" onClick={regenerateLook}>
          ↻ Regenerate lookbook
        </button>
      </div>
      <div className="ae-lb-tabs">
        {LOOKBOOK_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`ae-lb-tab${lookbookTab === tab ? ' active' : ''}`}
            onClick={() => setLookbookTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {!showMainLook ? (
        <div className="ae-tab-placeholder">
          <p className="ae-tab-placeholder-title">Generating {lookbookTab} variant…</p>
          <p className="ae-tab-placeholder-sub">
            Same intent and constraints · tuned for {lookbookTab.toLowerCase()} context
          </p>
          <button type="button" className="ae-cta ae-tab-cta" onClick={() => setLookbookTab('This Look')}>
            View primary look →
          </button>
        </div>
      ) : (
        <>
          <div className="ae-lb-body">
            <div className="ae-why-block">
              <div className="ae-why-header">Why this works for you</div>
              {WHY_ROWS.map((row) => (
                <div key={row.highlight} className="ae-why-row">
                  <div className="ae-why-check">✓</div>
                  <div className="ae-why-text">
                    {row.text}
                    <span>{row.highlight}</span>
                    {'suffix' in row ? row.suffix : ''}
                  </div>
                </div>
              ))}
            </div>
            <div className="ae-dna-strip">
              {dnaPills.map((pill) => (
                <div key={pill} className="ae-dna-pill">
                  {pill}
                </div>
              ))}
            </div>
            <div className="ae-outfit-stack">
              {OUTFIT_PIECES.map((piece) => (
                <div key={piece.name} className="ae-outfit-piece">
                  <div
                    className="ae-outfit-layer"
                    style={{ background: piece.layerColor }}
                  />
                  <div className="ae-outfit-img">{piece.emoji}</div>
                  <div className="ae-outfit-info">
                    <div className="ae-outfit-category">{piece.category}</div>
                    <div className="ae-outfit-brand">{piece.brand}</div>
                    <div className="ae-outfit-name">{piece.name}</div>
                    <div className="ae-outfit-price">{formatInr(piece.price)}</div>
                    <div className="ae-outfit-why">{piece.why}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="ae-total-bar">
              <div>
                <div className="ae-total-label">Complete look</div>
                <div className="ae-total-vs total-sublabel">
                  {total <= budget ? 'event-ready · under budget' : 'over budget — swap a piece'}
                </div>
              </div>
              <div className="text-right">
                <div className="ae-total-price">{formatInr(total)}</div>
                <div className="ae-total-vs">{lookbookSavesLine(budget, total)}</div>
              </div>
            </div>
          </div>

          <div className="ba-section">
            <div className="ba-label">Before vs After — Your Transformation</div>
            <div className="ba-cards">
              <div className="ba-card">
                <div className="ba-card-top">
                  <div className="ba-card-tag muted-tag">{BEFORE_AFTER.before.tag}</div>
                  <div
                    className="ba-card-avatar"
                    style={{ background: BEFORE_AFTER.before.avatarBg }}
                  >
                    {BEFORE_AFTER.before.emoji}
                  </div>
                  <div className="ba-card-style-name dark-text">
                    {BEFORE_AFTER.before.name}
                  </div>
                  <div className="ba-card-items">
                    {BEFORE_AFTER.before.items.map((item) => (
                      <span key={item}>
                        {item}
                        <br />
                      </span>
                    ))}
                  </div>
                </div>
                <div
                  className="ba-card-bottom"
                  style={{
                    background: BEFORE_AFTER.before.footerBg,
                    color: BEFORE_AFTER.before.footerColor,
                  }}
                >
                  {BEFORE_AFTER.before.footer}
                </div>
              </div>
              <div className="ba-card highlight">
                <div className="ba-card-top dark">
                  <div className="ba-card-tag accent-tag">{BEFORE_AFTER.after.tag}</div>
                  <div
                    className="ba-card-avatar"
                    style={{ background: BEFORE_AFTER.after.avatarBg }}
                  >
                    {BEFORE_AFTER.after.emoji}
                  </div>
                  <div className="ba-card-style-name light">{afterName}</div>
                  <div className="ba-card-items light">
                    {BEFORE_AFTER.after.items.map((item) => (
                      <span key={item}>
                        {item}
                        <br />
                      </span>
                    ))}
                  </div>
                </div>
                <div
                  className="ba-card-bottom"
                  style={{
                    background: BEFORE_AFTER.after.footerBg,
                    color: BEFORE_AFTER.after.footerColor,
                  }}
                >
                  {afterFooter}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
