"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FormField } from "@/components/FormField";
import { ErrorState } from "@/components/FeedbackStates";
import { getFirebaseAuth } from "@/lib/firebase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [resetError, setResetError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;

    if (!email.trim()) {
      setError("Please enter the email address for your account.");
      return;
    }

    setError("");
    setResetError("");
    setSubmitting(true);

    try {
      const auth = getFirebaseAuth();
      if (!auth) {
        setResetError(
          "Firebase Authentication is not configured yet. Password reset emails require Firebase configuration."
        );
        return;
      }
      await sendPasswordResetEmail(auth, email.trim());
      setSent(true);
    } catch {
      setResetError("Could not send reset email. Please verify the address and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-12">
        <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-[var(--color-accent)]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Customer Area
            </p>
          </div>
          <h1 className="mt-3 text-[34px] font-normal leading-[1.1] text-[var(--color-text)]">Reset password</h1>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-muted)]">
            Enter your email address and we will send a link to choose a new password.
          </p>

          {sent ? (
            <div className="mt-6 rounded-[var(--radius-control)] border border-[var(--color-success-border)] bg-[var(--color-success-bg)] p-4 text-sm text-[var(--color-success)]">
              <p className="font-medium">Reset instructions sent.</p>
              <p className="mt-1">
                If an account exists for {email}, check your inbox for the password reset link.
              </p>
              <Link href="/auth/sign-in" className="mt-3 inline-block font-medium underline">
                Return to sign in
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {resetError && <ErrorState title="Reset notice" description={resetError} />}

              <FormField
                id="reset-email"
                label="Email address"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error}
                placeholder="you@example.com"
              />

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-primary)] bg-[var(--color-primary)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
              >
                {submitting ? "Sending link..." : "Send reset link"}
              </button>
            </form>
          )}

          <p className="mt-6 border-t border-[var(--color-border)] pt-4 text-center text-sm text-[var(--color-muted)]">
            <Link href="/auth/sign-in" className="font-medium text-[var(--color-primary)] hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
