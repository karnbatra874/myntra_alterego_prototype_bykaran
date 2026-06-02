import { AlterEgoWordmark } from '../components/AlterEgoWordmark';
import { PrimaryEventEditor } from '../components/PrimaryEventEditor';
import { useAlterEgo } from '../context/AlterEgoContext';
import { useVibeSelection } from '../hooks/useVibeSelection';
import { BUDGET_MAX, BUDGET_MIN, BUDGET_STEP, DEFAULT_BUDGET } from '../data/event';
import { UPLOAD_SOURCES } from '../data/uploadSources';
import type { UploadSourceId } from '../context/AlterEgoContext';

export function InputPage() {
  const {
    startGeneration,
    budget,
    setBudget,
    event,
    setEvent,
    updateEvent,
    uploadReady,
    setUploadReady,
  } = useAlterEgo();
  const { vibes, selectedVibeId, selectVibe } = useVibeSelection();

  const handleFileChange = (id: UploadSourceId, file: File | undefined) => {
    setUploadReady(id, Boolean(file));
  };

  return (
    <div className="screen active">
      <div className="ae-header">
        <AlterEgoWordmark />
        <div className="ae-sub">Describe your intent, we generate your lookbook</div>
      </div>
      <div className="ae-body">
        <div className="ae-step">
          <div className="ae-step-label">01 — Your event</div>
          <PrimaryEventEditor
            event={event}
            budget={budget}
            onChange={updateEvent}
            onSelectPreset={setEvent}
          />
        </div>

        <div className="ae-step">
          <div className="ae-step-label">02 — Set budget</div>
          <div className="ae-budget-control">
            <input
              type="range"
              className="ae-budget-slider"
              min={BUDGET_MIN}
              max={BUDGET_MAX}
              step={BUDGET_STEP}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              aria-label="Outfit budget"
            />
            <div className="ae-budget-value">₹{budget.toLocaleString('en-IN')}</div>
          </div>
          {budget < DEFAULT_BUDGET && (
            <p className="ae-budget-hint">Budget mode — we&apos;ll prioritize value picks</p>
          )}
        </div>

        <div className="ae-step">
          <div className="ae-step-label">03 — Add yourself</div>
          <div className="ae-selfie-row">
            {UPLOAD_SOURCES.map((source) => {
              const ready = uploadReady[source.id];
              return (
                <label
                  key={source.id}
                  className={`ae-selfie-box ${source.modifier}`}
                  htmlFor={source.inputId}
                >
                  <input
                    id={source.inputId}
                    type="file"
                    accept={source.accept}
                    capture={source.capture}
                    className="sr-only"
                    onChange={(e) =>
                      handleFileChange(source.id, e.target.files?.[0])
                    }
                  />
                  <div className="ae-selfie-icon">{source.icon}</div>
                  <div className="ae-selfie-title">{source.title}</div>
                  <div className="ae-selfie-sub">{source.sub}</div>
                  <div
                    className={`ae-selfie-badge${ready ? ' ready' : ''}`}
                  >
                    {ready ? '✓ Ready' : source.badge}
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div className="ae-step">
          <div className="ae-step-label">04 — Aesthetic direction</div>
          <div className="ae-vibe-grid">
            {vibes.map((vibe) => (
              <button
                key={vibe.id}
                type="button"
                className={`ae-vibe-card${selectedVibeId === vibe.id ? ' sel' : ''}`}
                onClick={() => selectVibe(vibe.id)}
              >
                <div className="ae-vibe-emoji">{vibe.emoji}</div>
                <div className="ae-vibe-name">{vibe.name}</div>
                <div className="ae-vibe-desc">{vibe.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="ae-cta" onClick={startGeneration}>
          GENERATE LOOKBOOK →
        </button>
      </div>
    </div>
  );
}
