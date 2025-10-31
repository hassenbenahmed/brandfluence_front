import { create } from "zustand";
import { persist } from "zustand/middleware";
import Cookies from "js-cookie";

interface SessionUser {
  email: string;
  exp: number;
  role?: string;
  isStaff?: boolean;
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
      signOut: () => {
        // Clear all authentication cookies
        Cookies.remove("token");
        Cookies.remove("userRole");
        Cookies.remove("isStaff");
        set({ isLoggedIn: false, currentUser: null });
      },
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
