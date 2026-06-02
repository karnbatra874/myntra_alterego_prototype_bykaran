import { SCREEN_COUNT } from '../../data/screens';
import { useAlterEgo } from '../../context/AlterEgoContext';

export function NavButtons() {
  const { screenIndex, goBack, goNext, goTo } = useAlterEgo();
  const isFirst = screenIndex === 0;
  const isLast = screenIndex === SCREEN_COUNT - 1;

  return (
    <div className="nav-btns">
      <button
        type="button"
        onClick={goBack}
        disabled={isFirst}
        style={{ opacity: isFirst ? 0.3 : 1 }}
      >
        ← Back
      </button>
      {isLast ? (
        <button
          type="button"
          className="primary"
          onClick={() => goTo(0)}
        >
          Submit
        </button>
      ) : (
        <button type="button" className="primary" onClick={goNext}>
          Next Screen →
        </button>
      )}
    </div>
  );
}
