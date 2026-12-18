"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { FormField } from "@/components/FormField";
import { ErrorState } from "@/components/FeedbackStates";
import {
  createAdminSession,
  getAdminSession,
  isAdminAuthConfigured,
  signInFirebaseAdmin,
  signOutFirebaseAdmin,
  verifyAdminCredentials,
} from "@/lib/adminAuth";
import { isAdminUser } from "@/lib/admin";
import { isFirebaseConfigured } from "@/lib/firebase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const previewConfigured = isAdminAuthConfigured();
  const firebaseConfigured = isFirebaseConfigured();
  const canSignIn = previewConfigured || firebaseConfigured;

  useEffect(() => {
    if (getAdminSession()) {
      router.replace("/admin");
    }
  }, [router]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: Record<string, string> = {};
    if (!email.trim()) nextErrors.email = "Please enter your administrator email.";
    if (!password) nextErrors.password = "Please enter your password.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setAuthError("");
    setSubmitting(true);

    try {
      const previewValid = await verifyAdminCredentials(email, password);

      let firebaseUid: string | null = null;
      let firebaseAdmin = false;
      try {
        const user = await signInFirebaseAdmin(email, password);
        if (user) {
          firebaseUid = user.uid;
          firebaseAdmin = await isAdminUser(user.uid);
        }
      } catch {
        // The Firebase account may not exist yet; preview login can still work.
      }

      if (!previewValid && !firebaseAdmin) {
        if (firebaseUid) {
          await signOutFirebaseAdmin();
          setAuthError(
            "This Firebase account is not authorised as an administrator. Ask the site owner to add an admins record for this account."
          );
        } else {
          setAuthError(
            "Invalid email or password. Please check your credentials and try again."
          );
        }
        return;
      }

      createAdminSession(email);
      router.replace("/admin");
    } catch {
      setAuthError("Unable to verify credentials in this browser. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--color-section-warm)] px-5 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full border border-[var(--color-border)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-40 h-[28rem] w-[28rem] rounded-full border border-[var(--color-border)]"
      />

      <main className="relative w-full max-w-md">
        <Link href="/" className="mb-7 flex items-center justify-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-[var(--color-accent-soft)] bg-[var(--color-primary)] font-[family-name:var(--font-serif)] text-xl italic leading-none text-[var(--color-accent-soft)]">
            BL
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-serif)] text-[22px] font-medium tracking-[-0.01em] text-[var(--color-text)]">
              Black List
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.3em] text-[var(--color-muted)]">
              Travel Hub
            </span>
          </span>
        </Link>

        <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-card)] sm:p-9">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-[var(--color-accent)]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Administration
            </p>
          </div>
          <h1 className="mt-3 text-[34px] font-normal leading-[1.1] text-[var(--color-text)]">
            Admin sign in
          </h1>
          <p className="mt-2 text-sm leading-[1.7] text-[var(--color-muted)]">
            Sign in with your administrator credentials to open the operations panel.
          </p>

          {!canSignIn && (
            <div className="mt-5 rounded-[var(--radius-control)] border border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] p-3.5 text-xs leading-[1.6] text-[var(--color-warning)]">
              Admin sign-in is not configured yet. Add the Firebase web
              configuration to <code className="font-mono">.env.local</code> and
              create an administrator account in the Firebase Console.
            </div>
          )}

          {firebaseConfigured ? (
            <p className="mt-4 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-3 text-xs leading-[1.6] text-[var(--color-muted)]">
              Use the email and password of a Firebase Authentication account
              that has an active <code className="font-mono">admins/&lt;uid&gt;</code>{" "}
              record. Accounts without one can only open preview mode.
            </p>
          ) : (
            <p className="mt-4 rounded-[var(--radius-control)] border border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] px-3.5 py-3 text-xs leading-[1.6] text-[var(--color-warning)]">
              Firebase is not configured yet. This sign-in opens preview mode
              only; live saving is disabled. Add the{" "}
              <code className="font-mono">NEXT_PUBLIC_FIREBASE_*</code> values to{" "}
              <code className="font-mono">.env.local</code> to enable live
              editing.
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {authError && <ErrorState title="Sign-in failed" description={authError} />}

            <FormField
              id="admin-email"
              label="Email address"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={errors.email}
              placeholder="admin@example.com"
            />
            <FormField
              id="admin-password"
              label="Password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={errors.password}
            />

            <button
              type="submit"
              disabled={submitting || !canSignIn}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-primary)] bg-[var(--color-primary)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "Signing in..." : "Sign in to admin"}
            </button>
          </form>

          <p className="mt-6 border-t border-[var(--color-border)] pt-4 text-center text-xs text-[var(--color-muted)]">
            <Link href="/" className="font-medium text-[var(--color-text)] hover:text-[var(--color-accent)]">
              Back to public site
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
