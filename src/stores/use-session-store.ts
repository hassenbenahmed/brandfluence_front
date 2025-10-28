import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SessionUser {
  email: string;
  exp: number;
}

interface SessionState {
  isLoggedIn: boolean;
  currentUser: SessionUser | null;
  setLoggedIn: (value: boolean) => void;
  setCurrentUser: (user: SessionUser | null) => void;
  signOut: () => void;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      currentUser: null,
      setLoggedIn: (value) => set({ isLoggedIn: value }),
      setCurrentUser: (user) => set({ currentUser: user }),
      signOut: () => set({ isLoggedIn: false, currentUser: null }),
    }),
    {
      name: "session-storage",
      partialize: (state) => ({
        isLoggedIn: state.isLoggedIn,
        currentUser: state.currentUser,
      }),
    }
  )
);
