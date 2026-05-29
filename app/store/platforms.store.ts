// app/store/platforms.store.ts

import { create } from 'zustand';

import type { PlatformGroups } from '~/server';

//
//

interface PlatformsState {
  platforms: PlatformGroups | null;
  setPlatforms: (platforms: PlatformGroups | null) => void;
  clearPlatforms: () => void;
}

//
//

export const usePlatformsStore = create<PlatformsState>((set) => ({
  platforms: null,
  setPlatforms: (platforms) => set({ platforms }),
  clearPlatforms: () => set({ platforms: null }),
}));