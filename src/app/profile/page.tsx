"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SecondaryButton } from "@/components/Buttons";
import { EmptyState, LoadingState } from "@/components/FeedbackStates";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";

export default function ProfilePage() {
  const firebaseReady = isFirebaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(firebaseReady);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
  }, []);

  async function handleSignOut() {
    const auth = getFirebaseAuth();
    if (auth) {
      await signOut(auth);
    }
  }

  const displayName =
    user?.displayName?.trim() ||
    (user?.email ? user.email.split("@")[0] : "Customer");

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--color-border)] pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Customer Area
              </p>
            </div>
            <h1 className="mt-3 text-[34px] font-normal leading-[1.1] text-[var(--color-text)] md:text-[42px]">
              My Profile
            </h1>
          </div>
          {user && (
            <div className="flex flex-wrap gap-3">
              <SecondaryButton href="/account">My enquiries</SecondaryButton>
              <SecondaryButton type="button" onClick={handleSignOut}>
                Sign out
              </SecondaryButton>
            </div>
          )}
        </div>

        {loading ? (
          <div className="mt-8">
            <LoadingState message="Loading your profile..." />
          </div>
        ) : firebaseReady && !user ? (
          <div className="mt-8">
            <EmptyState
              title="Sign in to view your profile"
              description="Sign in to manage your account details and view your enquiries."
              action={
                <Link
                  href="/auth/sign-in"
                  className="inline-flex min-h-[46px] items-center rounded-[var(--radius-control)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[var(--color-primary-hover)]"
                >
                  Sign in
                </Link>
              }
            />
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 sm:p-8">
              <h2 className="text-2xl text-[var(--color-text)]">Profile details</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.1em] text-[var(--color-muted)]">
                    Full name
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--color-text)]">
                    {user ? displayName : "Ananya Nair (Sample)"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.1em] text-[var(--color-muted)]">
                    Email address
                  </dt>
                  <dd className="mt-1 text-[var(--color-text)]">
                    {user?.email || (firebaseReady ? "—" : "ananya.nair@example.com")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.1em] text-[var(--color-muted)]">
                    Account status
                  </dt>
                  <dd className="mt-1 text-[var(--color-text)]">
                    {user ? "Signed in" : "Preview mode"}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 sm:p-8">
              <h2 className="text-2xl text-[var(--color-text)]">Quick links</h2>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/account"
                  className="rounded-[var(--radius-control)] border border-[var(--color-border)] px-4 py-3 text-sm text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]"
                >
                  View my enquiries &amp; trips
                </Link>
                <Link
                  href="/track"
                  className="rounded-[var(--radius-control)] border border-[var(--color-border)] px-4 py-3 text-sm text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]"
                >
                  Track an enquiry with enquiry number
                </Link>
                <Link
                  href="/packages"
                  className="rounded-[var(--radius-control)] border border-[var(--color-border)] px-4 py-3 text-sm text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]"
                >
                  Browse packages
                </Link>
                <Link
                  href="/contact"
                  className="rounded-[var(--radius-control)] border border-[var(--color-border)] px-4 py-3 text-sm text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]"
                >
                  Contact us
                </Link>
              </div>
            </section>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
