import { create } from "zustand";

interface ProfileObjectState {
  username?: string;
  email?: string;
  id?: string;
  pic?: string;
}

interface ProfileState {
  profile: ProfileObjectState;
  setProfile: (profile: ProfileObjectState) => void;
}

const useProfileStore = create<ProfileState>()((set) => ({
  profile: {},
  setProfile: (profileObject) => set((state) => ({ profile: profileObject })),
}));

export default useProfileStore;
