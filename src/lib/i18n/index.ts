import { en } from "@/lib/i18n/en";

export const SUPPORTED_LOCALES = ["en"] as const;
export type AppLocale = "en";

export function normalizeLocale(raw: string | null | undefined): AppLocale {
  void raw;
  return "en";
}

export function getDictionary(_locale?: AppLocale) {
  void _locale;
  return en;
}

export type Dictionary = ReturnType<typeof getDictionary>;
