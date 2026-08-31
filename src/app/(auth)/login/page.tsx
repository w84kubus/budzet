"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/firebase/auth";
import { validateEmail } from "@/lib/validation";
import { useTranslation } from "@/lib/i18n";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      setError(emailCheck.error!);
      return;
    }

    if (!password) {
      setError(t.auth.login.enterPassword);
      return;
    }

    setLoading(true);

    try {
      await signIn(email.trim().toLowerCase(), password);
      router.push("/dashboard");
    } catch (err) {
      const code = (err as { code?: string }).code;
      if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential") {
        setError(t.auth.login.invalidCredentials);
      } else if (code === "auth/too-many-requests") {
        setError(t.auth.login.tooManyAttempts);
      } else {
        setError(t.auth.login.genericError);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="mb-1 font-display text-3xl font-semibold text-text">
          {t.auth.login.title}
        </h1>
        <p className="mb-8 text-sm text-muted">{t.auth.login.subtitle}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm text-muted">
              {t.auth.login.email}
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-line bg-panel-2 px-3 py-2.5 text-text placeholder:text-muted/50 focus:border-brass focus:outline-none"
              placeholder={t.auth.login.emailPlaceholder}
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm text-muted">
              {t.auth.login.password}
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-line bg-panel-2 px-3 py-2.5 text-text placeholder:text-muted/50 focus:border-brass focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-sm text-bad">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-brass py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? t.auth.login.submitting : t.auth.login.submit}
          </button>
        </form>

        <div className="mt-6 space-y-2 text-center text-sm">
          <Link
            href="/reset-password"
            className="block text-muted hover:text-text"
          >
            {t.auth.login.forgotPassword}
          </Link>
          <Link
            href="/register"
            className="block text-muted hover:text-text"
          >
            {t.auth.login.noAccount} <span className="text-brass">{t.auth.login.register}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
