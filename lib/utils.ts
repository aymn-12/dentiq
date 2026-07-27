import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  if (!price && price !== 0) return '0 د.ع';
  return `${price.toLocaleString('en-US')} د.ع`;
}
