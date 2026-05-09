"use client";

import { useMemo } from "react";
import {
  getDictionary,
  normalizeLocale,
  type AppLocale,
  type Dictionary,
} from "@/lib/i18n";

export function getClientLocale(): AppLocale {
  if (typeof document === "undefined") return "en";
  return normalizeLocale(document.documentElement.lang);
}

export function useClientDictionary(): Dictionary {
  const locale = getClientLocale();
  return useMemo(() => getDictionary(locale), [locale]);
}
