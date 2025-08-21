'use client';
import { create } from 'zustand';

type UIState = {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  lang: 'en' | 'es';
  setLang: (l: 'en'|'es') => void;
};

export const useUI = create<UIState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  lang: (typeof window !== 'undefined' && (localStorage.getItem('lang') as 'en'|'es')) || 'en',
  setLang: (l) => {
    if (typeof window !== 'undefined') localStorage.setItem('lang', l);
    set({ lang: l });
  }
}));
