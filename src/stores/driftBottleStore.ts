import { create } from 'zustand';
import type { DriftBottle, EmotionType } from '@/types';
import { getRandomBottle, sendBottle, getMyBottles, collectBottle } from '@/utils/mockApi';

export type TabType = 'ocean' | 'throw' | 'beach';

export interface FloatingBottle {
  id: string;
  x: number;
  y: number;
  delay: number;
  duration: number;
  rotation: number;
  loading: boolean;
  gazeProgress: number;
  isGazing: boolean;
}

interface Toast {
  message: string;
  type?: 'success' | 'info';
}

interface GazeRefs {
  timer: Record<string, number | null>;
  raf: Record<string, number | null>;
}

interface DriftBottleState {
  activeTab: TabType;
  selectedBottle: DriftBottle | null;
  floatingBottles: FloatingBottle[];
  myBottles: DriftBottle[];
  isLoadingMyBottles: boolean;
  throwAnimation: boolean;
  toast: Toast | null;
  selectedEmotion: EmotionType;
  gazeRefs: GazeRefs;
  toastTimeoutId: number | null;
  setActiveTab: (tab: TabType) => void;
  setSelectedBottle: (bottle: DriftBottle | null) => void;
  setSelectedEmotion: (emotion: EmotionType) => void;
  generateFloatingBottles: () => void;
  loadMyBottles: () => Promise<void>;
  showToast: (message: string, type?: 'success' | 'info') => void;
  handleOpenBottle: (floatingId: string) => Promise<void>;
  handleGazeStart: (floatingId: string) => void;
  handleGazeEnd: (floatingId: string) => void;
  handleWarm: () => Promise<void>;
  handleResonate: () => Promise<void>;
  handleDrift: () => void;
  handleRecordingComplete: (blob: Blob, duration: number, transcript?: string) => Promise<void>;
  cleanupGazeTimers: () => void;
}

export const useDriftBottleStore = create<DriftBottleState>((set, get) => ({
  activeTab: 'ocean',
  selectedBottle: null,
  floatingBottles: [],
  myBottles: [],
  isLoadingMyBottles: false,
  throwAnimation: false,
  toast: null,
  selectedEmotion: 'warm',
  gazeRefs: { timer: {}, raf: {} },
  toastTimeoutId: null,

  setActiveTab: (tab) => set({ activeTab: tab }),
  setSelectedBottle: (bottle) => set({ selectedBottle: bottle }),
  setSelectedEmotion: (emotion) => set({ selectedEmotion: emotion }),

  generateFloatingBottles: () => {
    const { gazeRefs } = get();
    Object.values(gazeRefs.timer).forEach((t) => {
      if (t !== null) clearTimeout(t);
    });
    Object.values(gazeRefs.raf).forEach((t) => {
      if (t !== null) cancelAnimationFrame(t);
    });

    const count = 3 + Math.floor(Math.random() * 3);
    const bottles: FloatingBottle[] = [];
    for (let i = 0; i < count; i++) {
      bottles.push({
        id: `fb-${Date.now()}-${i}`,
        x: 10 + Math.random() * 80,
        y: 55 + Math.random() * 35,
        delay: Math.random() * 2,
        duration: 4 + Math.random() * 4,
        rotation: Math.random() * 20 - 10,
        loading: false,
        gazeProgress: 0,
        isGazing: false,
      });
    }
    set({
      floatingBottles: bottles,
      gazeRefs: { timer: {}, raf: {} },
    });
  },

  loadMyBottles: async () => {
    set({ isLoadingMyBottles: true });
    try {
      const bottles = await getMyBottles();
      set({ myBottles: bottles });
    } catch {
      set({ myBottles: [] });
    } finally {
      set({ isLoadingMyBottles: false });
    }
  },

  showToast: (message, type) => {
    const { toastTimeoutId } = get();
    if (toastTimeoutId !== null) {
      clearTimeout(toastTimeoutId);
    }
    set({ toast: { message, type } });
    const timeoutId = window.setTimeout(() => set({ toast: null, toastTimeoutId: null }), 2500);
    set({ toastTimeoutId: timeoutId });
  },

  handleOpenBottle: async (floatingId) => {
    const { floatingBottles } = get();
    const fb = floatingBottles.find((b) => b.id === floatingId);
    if (!fb || fb.loading) return;

    set((state) => ({
      floatingBottles: state.floatingBottles.map((b) =>
        b.id === floatingId ? { ...b, loading: true, gazeProgress: 0, isGazing: false } : b
      ),
    }));

    try {
      const bottle = await getRandomBottle();
      set({ selectedBottle: bottle });
    } finally {
      set((state) => ({
        floatingBottles: state.floatingBottles.map((b) =>
          b.id === floatingId ? { ...b, loading: false } : b
        ),
      }));
    }
  },

  handleGazeStart: (floatingId) => {
    const { floatingBottles, handleOpenBottle } = get();
    const fb = floatingBottles.find((b) => b.id === floatingId);
    if (!fb || fb.loading) return;

    set((state) => ({
      floatingBottles: state.floatingBottles.map((b) =>
        b.id === floatingId ? { ...b, isGazing: true, gazeProgress: 0 } : b
      ),
    }));

    const startTime = Date.now();
    const activationTime = 1500;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / activationTime, 1);

      set((state) => ({
        floatingBottles: state.floatingBottles.map((b) =>
          b.id === floatingId && b.isGazing ? { ...b, gazeProgress: progress } : b
        ),
      }));

      if (progress >= 1) {
        handleOpenBottle(floatingId);
        return;
      }

      const currentRaf = get().gazeRefs.raf[floatingId];
      if (currentRaf !== undefined) {
        const newRaf = requestAnimationFrame(tick);
        set((state) => ({
          gazeRefs: {
            ...state.gazeRefs,
            raf: { ...state.gazeRefs.raf, [floatingId]: newRaf },
          },
        }));
      }
    };

    const rafId = requestAnimationFrame(tick);
    set((state) => ({
      gazeRefs: {
        ...state.gazeRefs,
        raf: { ...state.gazeRefs.raf, [floatingId]: rafId },
      },
    }));
  },

  handleGazeEnd: (floatingId) => {
    const { gazeRefs } = get();
    if (gazeRefs.raf[floatingId] !== null && gazeRefs.raf[floatingId] !== undefined) {
      cancelAnimationFrame(gazeRefs.raf[floatingId] as number);
    }

    set((state) => {
      const newRaf = { ...state.gazeRefs.raf };
      delete newRaf[floatingId];
      return {
        gazeRefs: { ...state.gazeRefs, raf: newRaf },
        floatingBottles: state.floatingBottles.map((b) =>
          b.id === floatingId ? { ...b, isGazing: false, gazeProgress: 0 } : b
        ),
      };
    });
  },

  handleWarm: async () => {
    const { selectedBottle, generateFloatingBottles, showToast } = get();
    if (selectedBottle && !selectedBottle.isSentByMe) {
      await collectBottle(selectedBottle);
      showToast('温暖已送达 ✨', 'success');
    }
    set({ selectedBottle: null });
    generateFloatingBottles();
  },

  handleResonate: async () => {
    const { selectedBottle, generateFloatingBottles, showToast } = get();
    if (selectedBottle && !selectedBottle.isSentByMe) {
      await collectBottle(selectedBottle);
      showToast('共鸣已收藏 💫', 'success');
    }
    set({ selectedBottle: null });
    generateFloatingBottles();
  },

  handleDrift: () => {
    const { generateFloatingBottles, showToast } = get();
    showToast('瓶子继续漂流~', 'info');
    set({ selectedBottle: null });
    generateFloatingBottles();
  },

  handleRecordingComplete: async (blob, duration, transcript) => {
    const { selectedEmotion, showToast } = get();
    set({ throwAnimation: true });
    try {
      await sendBottle(blob, duration, selectedEmotion, transcript || undefined);
      setTimeout(() => {
        set({ throwAnimation: false });
        showToast('瓶子已投入大海 🌊', 'success');
      }, 2000);
    } catch {
      set({ throwAnimation: false });
      showToast('发送失败，请重试', 'info');
    }
  },

  cleanupGazeTimers: () => {
    const { gazeRefs, toastTimeoutId } = get();
    Object.values(gazeRefs.raf).forEach((t) => {
      if (t !== null && t !== undefined) cancelAnimationFrame(t);
    });
    if (toastTimeoutId !== null) {
      clearTimeout(toastTimeoutId);
    }
  },
}));
