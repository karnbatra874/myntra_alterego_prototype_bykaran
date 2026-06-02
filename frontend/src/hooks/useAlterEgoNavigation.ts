import { useAlterEgo } from '../context/AlterEgoContext';
import { SCREEN_LABELS, SCREEN_PATHS } from '../data/screens';

export function useAlterEgoNavigation() {
  const { screenIndex, goTo, goNext, goBack } = useAlterEgo();

  return {
    screenIndex,
    screenLabel: SCREEN_LABELS[screenIndex],
    screenPath: SCREEN_PATHS[screenIndex],
    goTo,
    goNext,
    goBack,
    isFirst: screenIndex === 0,
    isLast: screenIndex === SCREEN_PATHS.length - 1,
  };
}
