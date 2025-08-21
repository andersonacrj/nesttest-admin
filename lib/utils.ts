// lib/utils.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Helper para combinar classes com Tailwind
export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}