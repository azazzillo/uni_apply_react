// src/store/useAuthStore.ts
import { create } from "zustand";

type Role = "applicant" | "secretary";

export interface User {
  id: number;
  full_name: string;
  email: string;
  role: Role;
}

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  switchRole: (role: Role) => void; // для теста можно оставить
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,

  // теперь принимаем готового пользователя с бэка
  login: (user) => {
    set({ user });
  },

  logout: () => set({ user: null }),

  switchRole: (role) =>
    set((state) =>
      state.user ? { user: { ...state.user, role } } : { user: null }
    ),
}));