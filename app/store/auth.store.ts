import { create } from 'zustand';

//
//

type AuthSyncStatus = 'idle' | 'syncing' | 'synced' | 'failed';

//
//

interface AuthState {
  syncStatus: AuthSyncStatus;
  syncError: string | null;
  setSyncStatus: (syncStatus: AuthSyncStatus) => void;
  setSyncError: (syncError: string | null) => void;
  resetAuth: () => void;
}

//
//

export const useAuthStore = create<AuthState>((set) => ({
  syncStatus: 'idle',
  syncError: null,

  setSyncStatus: (syncStatus) => set({ syncStatus }),
  setSyncError: (syncError) => set({ syncError }),
  resetAuth: () => set({ syncStatus: 'idle', syncError: null }),
}));