"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FormField } from "@/components/FormField";
import { ErrorState } from "@/components/FeedbackStates";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, (user) => {
      if (user) router.replace("/profile");
    });
  }, [router]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;

    const nextErrors: Record<string, string> = {};
    if (!email.trim()) nextErrors.email = "Please enter your email address.";
    if (!password) nextErrors.password = "Please enter your password.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setAuthError("");
    setSubmitting(true);

    try {
      const auth = getFirebaseAuth();
      if (!auth) {
        setAuthError(
          "Firebase Authentication is not configured yet. Add your Firebase keys to .env.local to enable live sign-in, or preview the Customer Area directly."
        );
        return;
      }
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/profile");
    } catch {
      setAuthError("Could not sign in with that email and password. Please check your details.");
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
          <h1 className="mt-3 text-[34px] font-normal leading-[1.1] text-[var(--color-text)]">Sign in</h1>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-muted)]">
            View your saved enquiries and confirmed trip details. Signing in is not required to browse packages.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {authError && <ErrorState title="Sign-in notice" description={authError} />}

            <FormField
              id="signin-email"
              label="Email address"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              placeholder="you@example.com"
            />
            <FormField
              id="signin-password"
              label="Password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />

            <div className="flex items-center justify-between text-xs">
              <Link
                href="/auth/forgot-password"
                className="font-medium text-[var(--color-primary)] hover:underline"
              >
                Forgot password?
              </Link>
              {!isFirebaseConfigured() && (
                <Link href="/account" className="text-[var(--color-muted)] underline">
                  Preview customer area
                </Link>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-primary)] bg-[var(--color-primary)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
            >
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 border-t border-[var(--color-border)] pt-4 text-center text-sm text-[var(--color-muted)]">
            Want to check an enquiry without signing in?{" "}
            <Link href="/track" className="font-medium text-[var(--color-primary)] hover:underline">
              Track enquiry
            </Link>
          </p>
          <p className="mt-3 text-center text-sm text-[var(--color-muted)]">
            New to Black List Travel Hub?{" "}
            <Link href="/auth/sign-up" className="font-medium text-[var(--color-primary)] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
