import { EVENT_PRESETS, formatEventMeta, type UserEvent } from '../data/event';

interface PrimaryEventEditorProps {
  event: UserEvent;
  budget: number;
  onChange: (patch: Partial<UserEvent>) => void;
  onSelectPreset: (preset: UserEvent) => void;
}

export function PrimaryEventEditor({
  event,
  budget,
  onChange,
  onSelectPreset,
}: PrimaryEventEditorProps) {
  return (
    <div className="ae-primary-event ae-primary-event--editable">
      <div className="ae-event-crown">🎯 Primary — Your Event</div>

      <div className="ae-event-presets" role="list" aria-label="Event presets">
        {EVENT_PRESETS.map((preset) => {
          const selected =
            preset.title === event.title && preset.details === event.details;
          return (
            <button
              key={preset.title}
              type="button"
              role="listitem"
              className={`ae-event-preset-chip${selected ? ' active' : ''}`}
              onClick={() => onSelectPreset(preset)}
            >
              <span aria-hidden="true">{preset.icon}</span> {preset.title}
            </button>
          );
        })}
      </div>

      <div className="ae-event-row">
        <label className="ae-event-icon-field" htmlFor="event-icon">
          <span className="sr-only">Event emoji</span>
          <input
            id="event-icon"
            type="text"
            className="ae-event-icon-input"
            value={event.icon}
            maxLength={4}
            onChange={(e) => onChange({ icon: e.target.value })}
            aria-label="Event emoji"
          />
        </label>
        <div className="ae-event-info">
          <label className="sr-only" htmlFor="event-title">
            Event name
          </label>
          <input
            id="event-title"
            type="text"
            className="ae-event-title-input"
            value={event.title}
            placeholder="e.g. Friend's Wedding"
            onChange={(e) => onChange({ title: e.target.value })}
          />
          <label className="sr-only" htmlFor="event-details">
            Venue, lighting, dress code
          </label>
          <textarea
            id="event-details"
            className="ae-event-details-input"
            value={event.details}
            rows={2}
            placeholder="e.g. Indoor · heavy lighting · formal dress code"
            onChange={(e) => onChange({ details: e.target.value })}
          />
          <div className="ae-event-meta">{formatEventMeta(event.details, budget)}</div>
        </div>
        <div className="ae-event-pill">Active</div>
      </div>
    </div>
  );
}
