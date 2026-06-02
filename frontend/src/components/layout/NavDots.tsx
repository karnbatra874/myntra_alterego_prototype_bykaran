import { SCREEN_COUNT } from '../../data/screens';
import { useAlterEgo } from '../../context/AlterEgoContext';

export function NavDots() {
  const { screenIndex, goTo } = useAlterEgo();

  return (
    <nav className="nav-dots" aria-label="Screen navigation">
      {Array.from({ length: SCREEN_COUNT }, (_, i) => (
        <button
          key={i}
          type="button"
          className={`dot${screenIndex === i ? ' active' : ''}`}
          onClick={() => goTo(i)}
          aria-label={`Go to screen ${i + 1}`}
          aria-current={screenIndex === i ? 'step' : undefined}
        />
      ))}
    </nav>
  );
}
