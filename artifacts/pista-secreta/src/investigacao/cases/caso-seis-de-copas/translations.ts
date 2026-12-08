import type { LocalizedText } from "@/i18n/types";
import { calendar, L } from "../localized";
import { SEIS_COPY } from "./translations-data";

const MONTH_TOKEN = /\b(?:JAN|FEV|MAR|ABR|MAI|JUN|JUL|AGO|SET|OUT|NOV|DEZ)\b/;
const MONTHS_ONLY = /\b(?:JAN|FEV|MAR|ABR|MAI|JUN|JUL|AGO|SET|OUT|NOV|DEZ)\b/g;
const DATE_PUNCTUATION = /^[\d\s:.,/·–—()-]+$/;

function isLocalized(value: object): boolean {
  return "pt-BR" in value && "en" in value && "es" in value;
}

function localizedValue(value: LocalizedText, lang: "en" | "es"): string {
  return typeof value === "string" ? value : value[lang] ?? value["pt-BR"];
}

function localizeString(source: string): string | LocalizedText {
  const withoutMonths = source.replace(MONTHS_ONLY, "");
  if (MONTH_TOKEN.test(source) && DATE_PUNCTUATION.test(withoutMonths)) {
    return calendar(source);
  }

  const exact = SEIS_COPY[source];
  if (exact) return exact;

  if (source.startsWith("⚙ ")) {
    const body = source.slice(2);
    const translated = SEIS_COPY[body];
    if (translated) {
      return L(
        source,
        "⚙ " + localizedValue(translated, "en"),
        "⚙ " + localizedValue(translated, "es"),
      );
    }
  }

  const separator = source.indexOf(": ");
  if (separator > 0) {
    const speaker = source.slice(0, separator + 2);
    const body = source.slice(separator + 2);
    const translated = SEIS_COPY[body];
    if (translated) {
      return L(
        source,
        speaker + localizedValue(translated, "en"),
        speaker + localizedValue(translated, "es"),
      );
    }
  }

  return source;
}

function localizeValue(value: unknown): unknown {
  if (typeof value === "string") return localizeString(value);
  if (Array.isArray(value)) return value.map(localizeValue);
  if (value && typeof value === "object") {
    if (isLocalized(value)) return value;
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, localizeValue(entry)]),
    );
  }
  return value;
}

export function localizeSeisDeCopas<T>(caseData: T): T {
  return localizeValue(caseData) as T;
}
