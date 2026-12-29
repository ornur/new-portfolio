import { useSyncExternalStore } from "react";

export const locales = ["en", "kk", "ru"] as const;
export type Locale = (typeof locales)[number];

const getLocaleFromPath = (pathname = window.location.pathname) => {
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  return locales.includes(firstSegment as Locale)
    ? (firstSegment as Locale)
    : undefined;
};

// The address decides the language, so links and reloads always agree
let locale: Locale = getLocaleFromPath() ?? "en";
document.documentElement.lang = locale;

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const changeLocale = (next: Locale) => {
  if (locale === next) return;
  locale = next;
  document.documentElement.lang = next;
  listeners.forEach((l) => l());
};

export const syncLocaleFromPath = (pathname: string) => {
  changeLocale(getLocaleFromPath(pathname) ?? "en");
};

export const useLocale = () => useSyncExternalStore(subscribe, () => locale);
