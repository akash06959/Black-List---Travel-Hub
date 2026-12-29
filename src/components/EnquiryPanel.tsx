"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { generateEnquiryReference } from "@/lib/content";
import { getFirebaseAuth, getFirestoreDb } from "@/lib/firebase";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FormField } from "./FormField";
import { SecondaryButton } from "./Buttons";
import { WhatsAppEnquiryButton } from "./WhatsAppEnquiryButton";

interface EnquiryPanelProps {
  packageSlug: string;
  packageName: string;
  duration: string;
  priceDisplay: string;
  priceCondition: string;
}

export function EnquiryPanel({
  packageSlug,
  packageName,
  duration,
  priceDisplay,
  priceCondition,
}: EnquiryPanelProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDates, setTravelDates] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [enquiryReference, setEnquiryReference] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;

    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!phone.trim()) nextErrors.phone = "Please enter a phone or WhatsApp number.";
    if (!consent) nextErrors.consent = "Please confirm you agree to be contacted about this enquiry.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError("");
    setSubmitting(true);

    const referenceCode = generateEnquiryReference();

    try {
      const db = getFirestoreDb();
      if (!db) {
        throw new Error("Firebase is not configured.");
      }
      const userId = getFirebaseAuth()?.currentUser?.uid;
      await setDoc(doc(db, "enquiries", referenceCode), {
        ...(userId ? { userId } : {}),
        packageSlug,
        packageId: packageSlug,
        packageName,
        customerName: name.trim(),
        customerPhone: phone.trim(),
        travelDates: travelDates.trim(),
        travellers: Number(travellers) || 2,
        notes: notes.trim(),
        status: "New",
        createdAt: serverTimestamp(),
      });
      setEnquiryReference(referenceCode);
      setSubmitted(true);
    } catch (err) {
      console.error("Failed to save enquiry:", err);
      setSubmitError(
        "We could not save the form right now. You can still message us directly on WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const customNote = [
    enquiryReference ? `Enquiry number: ${enquiryReference}` : "",
    travelDates ? `Preferred dates: ${travelDates}` : "",
    travellers ? `Travellers: ${travellers}` : "",
    notes ? `Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  return (
    <aside className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-7 md:p-8">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-[var(--color-accent)]" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
          {duration}
        </p>
      </div>
      <h2 className="mt-3 text-[26px] font-normal leading-[1.15] text-[var(--color-text)]">{packageName}</h2>
      <div className="mt-4 border-y border-[var(--color-border)] py-4">
        <p className="font-[family-name:var(--font-serif)] text-[28px] leading-none text-[var(--color-text)]">{priceDisplay}</p>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">{priceCondition}</p>
      </div>

      <div className="mt-5 space-y-3">
        <WhatsAppEnquiryButton
          packageName={packageName}
          customNote={customNote}
          className="w-full"
        />
        <p className="text-xs leading-relaxed text-[var(--color-muted)]">
          Opens WhatsApp with a pre-filled message. Your enquiry is sent once you press Send in WhatsApp.
        </p>

        <SecondaryButton
          type="button"
          className="w-full"
          onClick={() => setShowForm((prev) => !prev)}
        >
          {showForm ? "Hide enquiry form" : "Request a call or quote"}
        </SecondaryButton>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5 border-t border-[var(--color-border)] pt-6" noValidate>
          {submitted ? (
            <div className="rounded-[var(--radius-control)] border border-[var(--color-success-border)] bg-[var(--color-success-bg)] p-5 text-sm text-[var(--color-success)]">
              <p className="font-medium">Enquiry details recorded.</p>
              <p className="mt-1">
                Our team will review your request for {packageName}. For a faster reply, you can also{" "}
                <a
                  href={buildWhatsAppUrl(packageName, customNote)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  continue on WhatsApp
                </a>
                .
              </p>
              {enquiryReference && (
                <p className="mt-3 border-t border-[var(--color-success-border)] pt-3">
                  Your enquiry number is{" "}
                  <strong className="font-mono tracking-wide">{enquiryReference}</strong>. Keep it for reference when you contact us.
                </p>
              )}
              {enquiryReference && (
                <Link
                  href={`/track?ref=${enquiryReference}`}
                  className="mt-2 inline-block text-sm font-medium underline"
                >
                  Track this enquiry
                </Link>
              )}
            </div>
          ) : (
            <>
              <FormField
                id="pkg-name"
                label="Your name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
                placeholder="e.g. Ananya Nair"
              />
              <FormField
                id="pkg-phone"
                label="Phone / WhatsApp number"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                error={errors.phone}
                placeholder="+91 98..."
              />
              <div className="grid grid-cols-2 gap-3">
                <FormField
                  id="pkg-dates"
                  label="Preferred month / dates"
                  value={travelDates}
                  onChange={(e) => setTravelDates(e.target.value)}
                  placeholder="e.g. Oct 2026"
                />
                <FormField
                  id="pkg-travellers"
                  label="Travellers"
                  type="number"
                  min={1}
                  max={30}
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                />
              </div>
              <FormField
                id="pkg-notes"
                as="textarea"
                rows={3}
                label="Notes (optional)"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Hotel preference, departure city, or questions"
              />
              <div>
                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-muted)]">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[var(--color-primary)]"
                  />
                  <span>
                    I agree to let Black List Travel Hub contact me regarding this trip enquiry.
                  </span>
                </label>
                {errors.consent && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[var(--color-error)]">
                    {errors.consent}
                  </p>
                )}
              </div>

              {submitError && (
                <p role="alert" className="text-xs font-medium text-[var(--color-error)]">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-primary)] bg-[var(--color-primary)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
              >
                {submitting ? "Saving enquiry..." : "Submit enquiry"}
              </button>
            </>
          )}
        </form>
      )}
    </aside>
  );
}
