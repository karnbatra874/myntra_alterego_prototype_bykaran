import { useAlterEgo } from '../context/AlterEgoContext';
import { VIBES } from '../data/vibes';

export function useVibeSelection() {
  const { selectedVibeId, setSelectedVibeId } = useAlterEgo();
  const selectedVibe = VIBES.find((v) => v.id === selectedVibeId) ?? VIBES[0];

  return {
    vibes: VIBES,
    selectedVibeId,
    selectedVibe,
    selectVibe: setSelectedVibeId,
  };
}
