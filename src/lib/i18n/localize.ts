import type { AppLocale } from "@/lib/i18n";

export type I18nText = {
  en?: string;
  ar?: string;
};

export function pickLocalizedText(
  value: I18nText | undefined | null,
  locale: AppLocale,
  fallback = "",
): string {
  if (!value) return fallback;
  void locale;
  if (value.en?.trim()) return value.en.trim();
  return fallback;
}

export function normalizeI18nText(input: {
  en?: unknown;
  ar?: unknown;
}): I18nText {
  return {
    en: typeof input.en === "string" ? input.en.trim() : "",
    ar: typeof input.ar === "string" ? input.ar.trim() : "",
  };
}
