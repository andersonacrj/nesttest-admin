'use client';
import { create } from 'zustand';

type RecentItem = { trackingNumber: string; carrier: string; at: number };
type RecentState = { items: RecentItem[]; add: (i: RecentItem) => void; clear: () => void };

export const useRecent = create<RecentState>((set, get) => ({
  items: (typeof window !== 'undefined' && JSON.parse(localStorage.getItem('recent') || '[]')) || [],
  add: (i) => {
    const next = [i, ...get().items.filter((x) => x.trackingNumber !== i.trackingNumber)].slice(0, 10);
    if (typeof window !== 'undefined') localStorage.setItem('recent', JSON.stringify(next));
    set({ items: next });
  },
  clear: () => { if (typeof window !== 'undefined') localStorage.removeItem('recent'); set({ items: [] }); }
}));
