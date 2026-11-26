'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { STORE_CONFIG } from '@/lib/constants';

interface DeviceState {
  selectedModel: string | null;
  hasHydrated: boolean;
  setSelectedModel: (model: string | null) => void;
  clearSelection: () => void;
  setHasHydrated: (hydrated: boolean) => void;
}

export const useDeviceStore = create<DeviceState>()(
  persist(
    (set) => ({
      selectedModel: null,
      hasHydrated: false,
      setSelectedModel: (model) => set({ selectedModel: model }),
      clearSelection: () => set({ selectedModel: null }),
      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),
    }),
    {
      name: STORE_CONFIG.deviceStorageKey,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ selectedModel: state.selectedModel }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.hasHydrated = true;
        }
      },
    }
  )
);
