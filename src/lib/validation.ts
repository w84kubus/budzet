/**
 * Input validation and sanitization.
 * All user-facing text goes through sanitize() before storage.
 * Auth inputs have dedicated validators.
 */

import { getTranslations } from "@/lib/i18n";

// ─── Sanitization ───────────────────────────────────────────────────────────

/**
 * Strip HTML tags, control characters, and trim whitespace.
 * Prevents stored XSS if data ever renders outside React's escaping.
 */
export function sanitize(input: string): string {
  return input
    // Remove HTML/script tags
    .replace(/<[^>]*>/g, "")
    // Remove null bytes and other control chars (keep newlines and tabs)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    // Collapse excessive whitespace
    .replace(/\s{3,}/g, "  ")
    .trim();
}

/**
 * Sanitize and enforce max length.
 */
export function sanitizeWithLimit(input: string, maxLength: number): string {
  return sanitize(input).slice(0, maxLength);
}

// ─── Email validation ───────────────────────────────────────────────────────

/**
 * RFC 5322-compliant email regex (simplified but robust).
 * Rejects: spaces, consecutive dots, leading/trailing dots,
 *          missing TLD, missing @, special chars without quoting.
 */
const EMAIL_REGEX =
  /^[a-zA-Z0-9](?:[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]*[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/;

export function validateEmail(email: string): { valid: boolean; error: string | null } {
  const t = getTranslations();
  const trimmed = email.trim().toLowerCase();

  if (!trimmed) {
    return { valid: false, error: t.validation.emailRequired };
  }

  if (trimmed.length > 254) {
    return { valid: false, error: t.validation.emailTooLong };
  }

  // Block HTML/script injection attempts
  if (/<[^>]*>/.test(trimmed) || /[<>"']/.test(trimmed)) {
    return { valid: false, error: t.validation.emailInvalidChars };
  }

  // Block control characters and null bytes
  if (/[\x00-\x1F\x7F]/.test(trimmed)) {
    return { valid: false, error: t.validation.emailInvalidChars };
  }

  if (trimmed.includes("..")) {
    return { valid: false, error: t.validation.emailDoubleDot };
  }

  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: t.validation.emailInvalidFormat };
  }

  return { valid: true, error: null };
}

// ─── Password validation ────────────────────────────────────────────────────

const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 128;

export function validatePassword(password: string): { valid: boolean; error: string | null } {
  const t = getTranslations();

  if (password.length < PASSWORD_MIN_LENGTH) {
    return { valid: false, error: t.validation.passwordTooShort.replace("{min}", String(PASSWORD_MIN_LENGTH)) };
  }

  if (password.length > PASSWORD_MAX_LENGTH) {
    return { valid: false, error: t.validation.passwordTooLong.replace("{max}", String(PASSWORD_MAX_LENGTH)) };
  }

  if (!/[a-zA-Z]/.test(password)) {
    return { valid: false, error: t.validation.passwordNeedsLetter };
  }

  if (!/\d/.test(password)) {
    return { valid: false, error: t.validation.passwordNeedsDigit };
  }

  // Check for control characters / null bytes
  if (/[\x00-\x1F\x7F]/.test(password)) {
    return { valid: false, error: t.validation.passwordInvalidChars };
  }

  return { valid: true, error: null };
}

// ─── Generic text field validation ──────────────────────────────────────────

const MAX_NAME_LENGTH = 100;
const MAX_NOTE_LENGTH = 500;
const MAX_LABEL_LENGTH = 200;

export function validateName(name: string): { valid: boolean; sanitized: string; error: string | null } {
  const t = getTranslations();
  const sanitized = sanitizeWithLimit(name, MAX_NAME_LENGTH);

  if (!sanitized) {
    return { valid: false, sanitized, error: t.validation.nameRequired };
  }

  return { valid: true, sanitized, error: null };
}

export function validateNote(note: string): { valid: boolean; sanitized: string; error: string | null } {
  const sanitized = sanitizeWithLimit(note, MAX_NOTE_LENGTH);
  return { valid: true, sanitized, error: null };
}

export function validateLabel(label: string): { valid: boolean; sanitized: string; error: string | null } {
  const t = getTranslations();
  const sanitized = sanitizeWithLimit(label, MAX_LABEL_LENGTH);

  if (!sanitized) {
    return { valid: false, sanitized, error: t.validation.labelRequired };
  }

  return { valid: true, sanitized, error: null };
}

// ─── Amount validation ──────────────────────────────────────────────────────

const MAX_AMOUNT_GROSZE = 99_999_999; // 999 999,99 zł

export function validateAmount(grosze: number): { valid: boolean; error: string | null } {
  const t = getTranslations();

  if (!Number.isInteger(grosze)) {
    return { valid: false, error: t.validation.amountNotInteger };
  }

  if (grosze < 0) {
    return { valid: false, error: t.validation.amountNegative };
  }

  if (grosze > MAX_AMOUNT_GROSZE) {
    return { valid: false, error: t.validation.amountTooLarge };
  }

  return { valid: true, error: null };
}
