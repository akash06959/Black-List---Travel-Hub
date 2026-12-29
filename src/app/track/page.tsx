"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { StatusBadge } from "@/components/StatusBadge";
import { WhatsAppEnquiryButton } from "@/components/WhatsAppEnquiryButton";
import { getEnquiryForTracking, type EnquiryLookup } from "@/lib/content";

function toText(value: unknown, fallback = "—"): string {
  if (typeof value === "string" && value.trim()) return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return fallback;
}

export default function TrackEnquiryPage() {
  const [reference, setReference] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [enquiry, setEnquiry] = useState<EnquiryLookup | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (!ref) return;
    queueMicrotask(() => setReference(ref.toUpperCase()));
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = reference.trim().toUpperCase();
    if (!code) {
      setError("Please enter your enquiry number.");
      return;
    }

    setLoading(true);
    setError("");
    setEnquiry(null);
    try {
      const record = await getEnquiryForTracking(code);
      if (!record) {
        setError(
          `No enquiry found for "${code}". Check the enquiry number and try again, or message us on WhatsApp.`
        );
        return;
      }
      setEnquiry(record);
    } catch {
      setError(
        "Could not check the enquiry right now. Please try again or message us on WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  }

  const packageName = enquiry ? toText(enquiry.packageName) : "";

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-14 sm:px-6 lg:py-20">
        <div className="border-b border-[var(--color-border)] pb-8">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Enquiry Tracking
            </p>
          </div>
          <h1 className="mt-4 text-[36px] font-normal leading-[1.05] text-[var(--color-text)] md:text-[44px]">
            Check your enquiry status
          </h1>
          <p className="mt-4 text-[15px] leading-[1.75] text-[var(--color-muted)]">
            Enter the enquiry number you received after submitting the form. No sign-in is required.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
          noValidate
        >
          <label htmlFor="track-reference" className="block text-xs font-medium text-[var(--color-muted)]">
            Enquiry number
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="track-reference"
              type="text"
              value={reference}
              onChange={(event) => setReference(event.target.value.toUpperCase())}
              placeholder="ENQ-XXXXXX"
              className="min-h-[46px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 font-mono text-sm uppercase tracking-wide text-[var(--color-text)] placeholder:text-[var(--color-placeholder)] focus:border-[var(--color-accent)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-primary)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
            >
              {loading ? "Checking..." : "Track enquiry"}
            </button>
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-[var(--radius-control)] border border-[var(--color-error-border)] bg-[var(--color-error-bg)] px-3.5 py-3 text-sm text-[var(--color-error)]">
              {error}
            </p>
          )}
        </form>

        {enquiry && (
          <section className="mt-8 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-5">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
                  Enquiry {enquiry.id}
                </p>
                <h2 className="mt-1 text-[26px] font-normal leading-[1.15] text-[var(--color-text)]">
                  {packageName}
                </h2>
              </div>
              <StatusBadge status={toText(enquiry.status, "New")} />
            </div>

            <dl className="mt-5 grid gap-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[var(--color-muted)]">Customer name</dt>
                <dd className="mt-1 font-medium text-[var(--color-text)]">
                  {toText(enquiry.customerName)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--color-muted)]">Preferred travel date</dt>
                <dd className="mt-1 text-[var(--color-text)]">
                  {toText(enquiry.travelDates)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[var(--color-muted)]">Number of travellers</dt>
                <dd className="mt-1 text-[var(--color-text)]">
                  {toText(enquiry.travellers)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[var(--color-muted)]">Your message</dt>
                <dd className="mt-1 whitespace-pre-wrap text-[var(--color-muted)]">
                  {toText(enquiry.notes)}
                </dd>
              </div>
            </dl>

            <div className="mt-6">
              <WhatsAppEnquiryButton
                packageName={packageName}
                customNote={`Following up on enquiry ${enquiry.id}`}
                label="Message us about this enquiry"
                className="w-full"
              />
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
