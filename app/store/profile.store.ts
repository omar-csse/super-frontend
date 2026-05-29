import { create } from 'zustand';

//
//

export interface Profile {
  id: string;
  name: string;
  email: string;
  username: string;
}

//
//

interface ProfileState {
  profile: Profile | null;
  setProfile: (profile: Profile | null) => void;
  clearProfile: () => void;
}

//
//

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile }),
  clearProfile: () => set({ profile: null }),
}));