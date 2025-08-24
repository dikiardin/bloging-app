import { create } from "zustand";

interface AuthHistory {
  account: string;
  setAccount: (email: string) => void;
  signInHistory: string[];
  addSignInHistory: (email: string) => void;
}

export const useAccountStore = create<AuthHistory>((set) => ({
  account: "",
  setAccount: (email: string) => set({ account: email }),
  signInHistory: [],
  addSignInHistory: (email: string) => set((state) => ({
    signInHistory: [...state.signInHistory, email],
  })),
}));