/**
 * Central formatting utilities.
 * All PLN amounts, dates, and plurals go through here.
 * Language-aware: uses current language from i18n context.
 */

import { formatPLN, formatAmount } from "@/domain/money";
import { getTranslations } from "@/lib/i18n";

// Re-export money formatters as the single source of truth
export { formatPLN, formatAmount };

// ── Dates ──────────────────────────────────────────────────────────

/** "14 sie" or "14 Aug" */
export function formatDateShort(iso: string): string {
  const t = getTranslations();
  const d = new Date(iso);
  return `${d.getDate()} ${t.format.monthsShort[d.getMonth()]}`;
}

/** "14 sierpnia 2026" or "14 January 2026" */
export function formatDateFull(iso: string): string {
  const t = getTranslations();
  const d = new Date(iso);
  return `${d.getDate()} ${t.format.monthsFull[d.getMonth()]} ${d.getFullYear()}`;
}

/** "dziś"/"today", "wczoraj"/"yesterday", "2 dni temu"/"2 days ago", or short date */
export function formatDateRelative(iso: string): string {
  const t = getTranslations();
  const target = new Date(iso);
  const now = new Date();

  // Normalize to midnight for day comparison
  const targetDay = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  const todayDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const diffMs = todayDay.getTime() - targetDay.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return t.format.today;
  if (diffDays === 1) return t.format.yesterday;
  if (diffDays > 1 && diffDays <= 7) {
    const daysWord = pluralize(diffDays, t.format.day1, t.format.day2, t.format.day5);
    return t.format.daysAgo.replace("{n}", String(diffDays)).replace("{daysWord}", daysWord);
  }
  return formatDateShort(iso);
}

/** "Sierpień 2026" or "August 2026" */
export function formatMonthYear(iso: string): string {
  const t = getTranslations();
  const d = new Date(iso);
  return `${t.format.monthsNominative[d.getMonth()]} ${d.getFullYear()}`;
}

// ── Plurals ──────────────────────────────────────────────────────

/**
 * Plural selector (works for Polish and simple English).
 * n=1 → form1, n=2..4 (except 12..14) → form2, rest → form5
 * For English: form1 is singular, form2/form5 is plural.
 */
export function pluralize(n: number, form1: string, form2: string, form5: string): string {
  const abs = Math.abs(n);
  if (abs === 1) return form1;
  const lastTwo = abs % 100;
  const lastOne = abs % 10;
  if (lastOne >= 2 && lastOne <= 4 && (lastTwo < 10 || lastTwo >= 20)) return form2;
  return form5;
}

/** "1 dzień"/"1 day", "2 dni"/"2 days" */
export function pluralDni(n: number): string {
  const t = getTranslations();
  return pluralize(n, t.format.day1, t.format.day2, t.format.day5);
}

/** "1 transakcja"/"1 transaction", "2 transakcje"/"2 transactions" */
export function pluralTransakcje(n: number): string {
  const t = getTranslations();
  return pluralize(n, t.format.transaction1, t.format.transaction2, t.format.transaction5);
}

/** "1 koperta"/"1 envelope", "2 koperty"/"2 envelopes" */
export function pluralKoperty(n: number): string {
  const t = getTranslations();
  return pluralize(n, t.format.envelope1, t.format.envelope2, t.format.envelope5);
}

// ── Amount helpers ────────────────────────────────────────────────

/** Format grosze with sign: "+1 234,56 zł" or "−1 234,56 zł" */
export function formatAmountSigned(grosze: number, kind: "income" | "expense"): string {
  const t = getTranslations();
  const sign = kind === "income" ? "+" : "−";
  return `${sign}${formatAmount(Math.abs(grosze))} ${t.common.zl}`;
}
