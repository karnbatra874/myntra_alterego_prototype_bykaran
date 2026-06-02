import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DEFAULT_BUDGET, DEFAULT_EVENT, type UserEvent } from '../data/event';
import { DEFAULT_VIBE_ID } from '../data/vibes';
import {
  pathFromScreenIndex,
  screenIndexFromPath,
  SCREEN_COUNT,
} from '../data/screens';

export type UploadSourceId = 'selfie' | 'instagram' | 'pinterest';

interface AlterEgoContextValue {
  screenIndex: number;
  goTo: (index: number) => void;
  goNext: () => void;
  goBack: () => void;
  startGeneration: () => void;
  regenerateLook: () => void;
  selectedVibeId: string;
  setSelectedVibeId: (id: string) => void;
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  lookbookTab: string;
  setLookbookTab: (tab: string) => void;
  budget: number;
  setBudget: (budget: number) => void;
  event: UserEvent;
  setEvent: (event: UserEvent) => void;
  updateEvent: (patch: Partial<UserEvent>) => void;
  uploadReady: Record<UploadSourceId, boolean>;
  setUploadReady: (id: UploadSourceId, ready: boolean) => void;
  loadingKey: number;
  restartLoading: () => void;
  lookbookApiTotal: number | null;
  setLookbookApiTotal: (total: number | null) => void;
}

const AlterEgoContext = createContext<AlterEgoContextValue | null>(null);

const INITIAL_UPLOAD: Record<UploadSourceId, boolean> = {
  selfie: false,
  instagram: false,
  pinterest: false,
};

export function AlterEgoProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const screenIndex = screenIndexFromPath(pathname);

  const [selectedVibeId, setSelectedVibeId] = useState(DEFAULT_VIBE_ID);
  const [activeFilter, setActiveFilter] = useState('Men');
  const [lookbookTab, setLookbookTab] = useState('This Look');
  const [budget, setBudget] = useState(DEFAULT_BUDGET);
  const [event, setEvent] = useState<UserEvent>(DEFAULT_EVENT);
  const [uploadReady, setUploadReadyState] =
    useState<Record<UploadSourceId, boolean>>(INITIAL_UPLOAD);
  const [loadingKey, setLoadingKey] = useState(0);
  const [lookbookApiTotal, setLookbookApiTotal] = useState<number | null>(null);

  const restartLoading = useCallback(() => {
    setLoadingKey((k) => k + 1);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= SCREEN_COUNT) return;
      navigate(pathFromScreenIndex(index));
    },
    [navigate],
  );

  const startGeneration = useCallback(() => {
    restartLoading();
    navigate('/loading');
  }, [navigate, restartLoading]);

  const regenerateLook = useCallback(() => {
    restartLoading();
    navigate('/loading');
  }, [navigate, restartLoading]);

  const goNext = useCallback(() => {
    const next = Math.min(screenIndex + 1, SCREEN_COUNT - 1);
    if (screenIndex === 1 && next === 2) {
      restartLoading();
    }
    goTo(next);
  }, [goTo, restartLoading, screenIndex]);

  const goBack = useCallback(() => {
    goTo(Math.max(screenIndex - 1, 0));
  }, [goTo, screenIndex]);

  const setUploadReady = useCallback((id: UploadSourceId, ready: boolean) => {
    setUploadReadyState((prev) => ({ ...prev, [id]: ready }));
  }, []);

  const updateEvent = useCallback((patch: Partial<UserEvent>) => {
    setEvent((prev) => ({ ...prev, ...patch }));
  }, []);

  const value = useMemo(
    () => ({
      screenIndex,
      goTo,
      goNext,
      goBack,
      startGeneration,
      regenerateLook,
      selectedVibeId,
      setSelectedVibeId,
      activeFilter,
      setActiveFilter,
      lookbookTab,
      setLookbookTab,
      budget,
      setBudget,
      event,
      setEvent,
      updateEvent,
      uploadReady,
      setUploadReady,
      loadingKey,
      restartLoading,
      lookbookApiTotal,
      setLookbookApiTotal,
    }),
    [
      screenIndex,
      goTo,
      goNext,
      goBack,
      startGeneration,
      regenerateLook,
      selectedVibeId,
      activeFilter,
      lookbookTab,
      budget,
      event,
      uploadReady,
      setUploadReady,
      loadingKey,
      restartLoading,
      lookbookApiTotal,
    ],
  );

  return (
    <AlterEgoContext.Provider value={value}>{children}</AlterEgoContext.Provider>
  );
}

export function useAlterEgo() {
  const ctx = useContext(AlterEgoContext);
  if (!ctx) {
    throw new Error('useAlterEgo must be used within AlterEgoProvider');
  }
  return ctx;
}
