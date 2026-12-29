"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { collection, getDocs, query, where } from "firebase/firestore";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SecondaryButton } from "@/components/Buttons";
import { StatusBadge } from "@/components/StatusBadge";
import { EmptyState, LoadingState } from "@/components/FeedbackStates";
import { WhatsAppEnquiryButton } from "@/components/WhatsAppEnquiryButton";
import { SAMPLE_BOOKINGS, SAMPLE_ENQUIRIES } from "@/data/travel";
import {
  getFirebaseAuth,
  getFirestoreDb,
  isFirebaseConfigured,
} from "@/lib/firebase";

interface AccountEnquiry {
  id: string;
  packageName: string;
  travelDates: string;
  travellers: number;
  notes: string;
  status: string;
}

interface AccountBooking {
  id: string;
  referenceCode: string;
  packageName: string;
  departureDate: string;
  paymentStatus: string;
  bookingStatus: string;
}

function toText(value: unknown, fallback = ""): string {
  if (typeof value === "string" && value.trim()) return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return fallback;
}

function mapEnquiry(id: string, data: Record<string, unknown>): AccountEnquiry {
  return {
    id,
    packageName: toText(data.packageName, "Enquiry"),
    travelDates: toText(data.travelDates, "Flexible"),
    travellers: Number(data.travellers) || 1,
    notes: toText(data.notes),
    status: toText(data.status, "New"),
  };
}

function mapBooking(id: string, data: Record<string, unknown>): AccountBooking {
  return {
    id,
    referenceCode: toText(data.referenceCode, id),
    packageName: toText(data.packageName, "Trip"),
    departureDate: toText(data.travelDate ?? data.travelDatesLabel, "—"),
    paymentStatus: toText(data.paymentStatus, "Pending"),
    bookingStatus: toText(data.bookingStatus, "Pending Confirmation"),
  };
}

const PREVIEW_ENQUIRIES: AccountEnquiry[] = SAMPLE_ENQUIRIES.map((enquiry) => ({
  id: enquiry.id,
  packageName: enquiry.packageName,
  travelDates: enquiry.travelDates,
  travellers: enquiry.travellers,
  notes: enquiry.notes,
  status: enquiry.status,
}));

const PREVIEW_BOOKINGS: AccountBooking[] = SAMPLE_BOOKINGS.slice(0, 1).map((booking) => ({
  id: booking.id,
  referenceCode: booking.referenceCode,
  packageName: booking.packageName,
  departureDate: booking.departureDate,
  paymentStatus: booking.paymentStatus,
  bookingStatus: booking.bookingStatus,
}));

export default function AccountPage() {
  const firebaseReady = isFirebaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(firebaseReady);
  const [enquiries, setEnquiries] = useState<AccountEnquiry[]>([]);
  const [bookings, setBookings] = useState<AccountBooking[]>([]);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState("");
  const [dataError, setDataError] = useState("");

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    let cancelled = false;

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (cancelled) return;
      setUser(currentUser);

      if (!currentUser) {
        setEnquiries([]);
        setBookings([]);
        setSelectedEnquiryId("");
        setDataError("");
        setLoading(false);
        return;
      }

      setLoading(true);
      setDataError("");
      void (async () => {
        try {
          const db = getFirestoreDb();
          if (!db) {
            if (!cancelled) setLoading(false);
            return;
          }
          const [enquirySnapshot, bookingSnapshot] = await Promise.all([
            getDocs(
              query(
                collection(db, "enquiries"),
                where("userId", "==", currentUser.uid)
              )
            ),
            getDocs(
              query(
                collection(db, "bookings"),
                where("userId", "==", currentUser.uid)
              )
            ),
          ]);
          if (cancelled) return;
          const nextEnquiries = enquirySnapshot.docs.map((record) =>
            mapEnquiry(record.id, record.data())
          );
          const nextBookings = bookingSnapshot.docs.map((record) =>
            mapBooking(record.id, record.data())
          );
          setEnquiries(nextEnquiries);
          setBookings(nextBookings);
          setSelectedEnquiryId(nextEnquiries[0]?.id ?? "");
        } catch {
          if (!cancelled) {
            setDataError(
              "Could not load your enquiries right now. Please try again later."
            );
          }
        } finally {
          if (!cancelled) setLoading(false);
        }
      })();
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  async function handleSignOut() {
    const auth = getFirebaseAuth();
    if (auth) {
      await signOut(auth);
    }
  }

  const shownEnquiries = firebaseReady ? enquiries : PREVIEW_ENQUIRIES;
  const shownBookings = firebaseReady ? bookings : PREVIEW_BOOKINGS;
  const selectedEnquiry =
    shownEnquiries.find((enquiry) => enquiry.id === selectedEnquiryId) ??
    shownEnquiries[0] ??
    null;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[var(--content-width)] flex-1 px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--color-border)] pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Customer Area
              </p>
            </div>
            <h1 className="mt-3 text-[34px] font-normal leading-[1.1] text-[var(--color-text)] md:text-[42px]">
              {user?.displayName ? `Welcome, ${user.displayName}` : "Your Enquiries & Trips"}
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <SecondaryButton href="/packages">Browse packages</SecondaryButton>
            {user && (
              <SecondaryButton type="button" onClick={handleSignOut}>
                Sign out
              </SecondaryButton>
            )}
          </div>
        </div>

        {!firebaseReady && (
          <div className="mt-6 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-soft-accent)] p-4 text-sm text-[var(--color-text)]">
            Showing sample customer records for layout preview. Connect Firebase in{" "}
            <code className="rounded bg-white px-1.5 py-0.5 text-xs">.env.local</code> to load live customer accounts.
          </div>
        )}

        {loading ? (
          <div className="mt-8">
            <LoadingState message="Loading your account..." />
          </div>
        ) : firebaseReady && !user ? (
          <div className="mt-8">
            <EmptyState
              title="Sign in to view your enquiry history"
              description="You can browse all destinations and packages without an account, check an enquiry with its enquiry number, or sign in to see enquiries submitted while signed in."
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    href="/auth/sign-in"
                    className="inline-flex min-h-[46px] items-center rounded-[var(--radius-control)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[var(--color-primary-hover)]"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/track"
                    className="inline-flex min-h-[46px] items-center rounded-[var(--radius-control)] border border-[var(--color-border)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text)] transition-colors duration-300 hover:border-[var(--color-accent)]"
                  >
                    Track enquiry
                  </Link>
                </div>
              }
            />
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
                <h2 className="text-2xl text-[var(--color-text)]">Enquiry history</h2>
                {dataError && (
                  <p role="alert" className="mt-4 rounded-[var(--radius-control)] border border-[var(--color-error-border)] bg-[var(--color-error-bg)] px-3.5 py-3 text-sm text-[var(--color-error)]">
                    {dataError}
                  </p>
                )}
                {!dataError && shownEnquiries.length === 0 ? (
                  <div className="mt-4 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] p-5 text-sm text-[var(--color-muted)]">
                    <p>
                      No enquiries are linked to this account yet. Enquiries submitted while signed in appear here.
                    </p>
                    <p className="mt-2">
                      Submitted as a guest?{" "}
                      <Link href="/track" className="font-medium text-[var(--color-primary)] underline">
                        Track enquiry with your enquiry number
                      </Link>
                      .
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 divide-y divide-[var(--color-border)]">
                    {shownEnquiries.map((enq) => {
                      const active = selectedEnquiry?.id === enq.id;
                      return (
                        <button
                          key={enq.id}
                          type="button"
                          onClick={() => setSelectedEnquiryId(enq.id)}
                          className={`flex w-full items-center justify-between gap-4 py-4 text-left transition-colors ${
                            active ? "bg-[var(--color-background)] px-3 -mx-3 rounded-[var(--radius-control)]" : ""
                          }`}
                        >
                          <div>
                            <p className="font-medium text-[var(--color-text)]">{enq.packageName}</p>
                            <p className="mt-0.5 text-xs text-[var(--color-muted)]">
                              {enq.id} · {enq.travelDates} · {enq.travellers} travellers
                            </p>
                          </div>
                          <StatusBadge status={enq.status} />
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>

              <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
                <h2 className="text-2xl text-[var(--color-text)]">Confirmed trips</h2>
                <div className="mt-4 space-y-4">
                  {shownBookings.length === 0 ? (
                    <p className="text-sm text-[var(--color-muted)]">
                      No confirmed trips yet. Your confirmed bookings will appear here.
                    </p>
                  ) : (
                    shownBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-medium text-[var(--color-text)]">
                            {booking.packageName}
                          </p>
                          <StatusBadge status={booking.bookingStatus} />
                        </div>
                        <dl className="mt-3 grid gap-2 text-xs text-[var(--color-muted)] sm:grid-cols-3">
                          <div>
                            <dt className="font-medium text-[var(--color-text)]">Reference</dt>
                            <dd>{booking.referenceCode}</dd>
                          </div>
                          <div>
                            <dt className="font-medium text-[var(--color-text)]">Departure</dt>
                            <dd>{booking.departureDate}</dd>
                          </div>
                          <div>
                            <dt className="font-medium text-[var(--color-text)]">Payment status</dt>
                            <dd>{booking.paymentStatus}</dd>
                          </div>
                        </dl>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
                <h2 className="text-2xl text-[var(--color-text)]">Profile</h2>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.1em] text-[var(--color-muted)]">
                      Name
                    </dt>
                    <dd className="font-medium text-[var(--color-text)]">
                      {user?.displayName || (firebaseReady ? "—" : "Ananya Nair (Sample)")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.1em] text-[var(--color-muted)]">
                      Email
                    </dt>
                    <dd className="text-[var(--color-muted)]">
                      {user?.email || (firebaseReady ? "—" : "ananya.nair@example.com")}
                    </dd>
                  </div>
                </dl>
              </section>

              {selectedEnquiry && (
                <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-2xl text-[var(--color-text)]">Enquiry details</h2>
                    <StatusBadge status={selectedEnquiry.status} />
                  </div>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="text-xs text-[var(--color-muted)]">Enquiry number</dt>
                      <dd className="font-mono font-medium text-[var(--color-text)]">
                        {selectedEnquiry.id}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--color-muted)]">Package</dt>
                      <dd className="font-medium text-[var(--color-text)]">
                        {selectedEnquiry.packageName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--color-muted)]">Preferred dates</dt>
                      <dd className="text-[var(--color-text)]">{selectedEnquiry.travelDates}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--color-muted)]">Travellers</dt>
                      <dd className="text-[var(--color-text)]">{selectedEnquiry.travellers}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--color-muted)]">Notes</dt>
                      <dd className="text-[var(--color-muted)]">{selectedEnquiry.notes || "—"}</dd>
                    </div>
                  </dl>
                  <div className="mt-5">
                    <WhatsAppEnquiryButton
                      packageName={selectedEnquiry.packageName}
                      customNote={`Following up on enquiry ${selectedEnquiry.id}`}
                      label="Message about this enquiry"
                      className="w-full"
                    />
                  </div>
                </section>
              )}
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
