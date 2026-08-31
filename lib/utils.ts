import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isHttpUrl(value: string | undefined | null): value is string {
  if (!value) return false;
  return value.startsWith("http://") || value.startsWith("https://");
}

export function mailtoHref(email: string) {
  return `mailto:${email}`;
}
