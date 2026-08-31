"use client";

import { useState, useRef, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/firebase/auth";
import { validateEmail, validatePassword } from "@/lib/validation";
import { useTranslation } from "@/lib/i18n";

const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const MAX_ATTEMPTS = 3;
const COOLDOWN_MS = 30_000; // 30s cooldown after hitting limit

export default function RegisterPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const attemptsRef = useRef<number[]>([]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    // Client-side rate limiting
    const now = Date.now();
    if (now < cooldownUntil) {
      const secs = Math.ceil((cooldownUntil - now) / 1000);
      setError(t.auth.register.rateLimitWait.replace("{seconds}", String(secs)));
      return;
    }

    // Clean old attempts outside window
    attemptsRef.current = attemptsRef.current.filter(
      (ts) => now - ts < RATE_LIMIT_WINDOW_MS
    );

    if (attemptsRef.current.length >= MAX_ATTEMPTS) {
      setCooldownUntil(now + COOLDOWN_MS);
      setError(t.auth.register.rateLimitCooldown);
      return;
    }

    attemptsRef.current.push(now);

    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      setError(emailCheck.error!);
      return;
    }

    const passwordCheck = validatePassword(password);
    if (!passwordCheck.valid) {
      setError(passwordCheck.error!);
      return;
    }

    if (password !== confirmPassword) {
      setError(t.auth.register.passwordsMismatch);
      return;
    }

    setLoading(true);
    try {
      await signUp(email.trim().toLowerCase(), password);
      router.push("/onboarding");
    } catch (err) {
      const code = (err as { code?: string }).code;
      if (code === "auth/email-already-in-use") {
        setError(t.auth.register.emailInUse);
      } else if (code === "auth/weak-password") {
        setError(t.auth.register.weakPassword);
      } else if (code === "auth/invalid-email") {
        setError(t.auth.register.invalidEmail);
      } else if (code === "auth/too-many-requests") {
        setError(t.auth.register.tooManyAttempts);
      } else {
        setError(t.auth.register.genericError);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="mb-1 font-display text-3xl font-semibold text-text">
          {t.auth.register.title}
        </h1>
        <p className="mb-8 text-sm text-muted">
          {t.auth.register.subtitle}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm text-muted">
              {t.auth.register.email}
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-line bg-panel-2 px-3 py-2.5 text-text placeholder:text-muted/50 focus:border-brass focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm text-muted">
              {t.auth.register.password}
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="new-password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-line bg-panel-2 px-3 py-2.5 text-text placeholder:text-muted/50 focus:border-brass focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1 block text-sm text-muted"
            >
              {t.auth.register.confirmPassword}
            </label>
            <input
              id="confirmPassword"
              type="password"
              required
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-lg border border-line bg-panel-2 px-3 py-2.5 text-text placeholder:text-muted/50 focus:border-brass focus:outline-none"
            />
          </div>

          {error && <p className="text-sm text-bad">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-brass py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? t.auth.register.submitting : t.auth.register.submit}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <Link href="/login" className="text-muted hover:text-text">
            {t.auth.register.hasAccount} <span className="text-brass">{t.auth.register.login}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
