import { useAlterEgoNavigation } from '../../hooks/useAlterEgoNavigation';

export function ScreenLabel() {
  const { screenLabel } = useAlterEgoNavigation();

  return (
    <div className="screen-label" id="screen-label">
      {screenLabel}
    </div>
  );
}
