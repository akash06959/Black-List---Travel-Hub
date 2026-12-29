"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FormField } from "@/components/FormField";
import { WhatsAppEnquiryButton } from "@/components/WhatsAppEnquiryButton";
import { AGENCY_INFO } from "@/data/travel";
import { useSiteText } from "@/components/SiteContentProvider";
import { generateEnquiryReference } from "@/lib/content";
import { getFirebaseAuth, getFirestoreDb } from "@/lib/firebase";
import { buildTelUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  const headerEyebrow = useSiteText("contact.header.eyebrow", "Contact");
  const headerTitle = useSiteText("contact.header.title", "Talk to our travel team");
  const headerDescription = useSiteText(
    "contact.header.description",
    `Reach out on WhatsApp for quick trip discussions, or send us a message below. ${AGENCY_INFO.responseNote}`
  );
  const whatsappEyebrow = useSiteText("contact.whatsapp.eyebrow", "Fastest reply");
  const whatsappTitle = useSiteText("contact.whatsapp.title", "Direct WhatsApp");
  const whatsappDescription = useSiteText(
    "contact.whatsapp.description",
    "The fastest way to discuss destinations, dates, or package customisations."
  );
  const detailsTitle = useSiteText("contact.details.title", "Agency details");
  const formTitle = useSiteText("contact.form.title", "Send an enquiry");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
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
    if (!email.trim() && !phone.trim()) {
      nextErrors.phone = "Please provide either a phone number or email address.";
    }
    if (!message.trim()) nextErrors.message = "Please share a short note about your trip.";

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
        packageName: "General Trip Enquiry",
        customerName: name.trim(),
        customerEmail: email.trim(),
        customerPhone: phone.trim(),
        notes: message.trim(),
        status: "New",
        createdAt: serverTimestamp(),
      });
      setEnquiryReference(referenceCode);
      setSubmitted(true);
    } catch (err) {
      console.error("Failed to save enquiry:", err);
      setSubmitError(
        "We could not send the form right now. Please message us on WhatsApp or call the office instead."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[var(--content-width)] flex-1 px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-3xl border-b border-[var(--color-border)] pb-10">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              {headerEyebrow}
            </p>
          </div>
          <h1 className="mt-4 text-[40px] font-normal leading-[1.02] text-[var(--color-text)] md:text-[56px]">
            {headerTitle}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-[var(--color-muted)] md:text-base">
            {headerDescription}
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-9">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                {whatsappEyebrow}
              </p>
              <h2 className="mt-2 text-[26px] font-normal leading-[1.15] text-[var(--color-text)]">
                {whatsappTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] text-[var(--color-muted)]">
                {whatsappDescription}
              </p>
              <div className="mt-5">
                <WhatsAppEnquiryButton label="Open WhatsApp Chat" className="w-full" />
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-9">
              <h2 className="text-[26px] font-normal leading-[1.15] text-[var(--color-text)]">
                {detailsTitle}
              </h2>
              <dl className="mt-6 divide-y divide-[var(--color-border)] text-sm">
                <div className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">Phone / WhatsApp</dt>
                  <dd className="flex flex-col gap-1 text-[var(--color-text)]">
                    {AGENCY_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={buildTelUrl(phone)}
                        className="transition-colors hover:text-[var(--color-accent)]"
                      >
                        {phone}
                      </a>
                    ))}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">Email</dt>
                  <dd className="text-[var(--color-text)]">{AGENCY_INFO.email}</dd>
                </div>
                <div className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">Office</dt>
                  <dd className="text-[var(--color-text)]">{AGENCY_INFO.address}</dd>
                </div>
                <div className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">Hours</dt>
                  <dd className="text-[var(--color-text)]">{AGENCY_INFO.officeHours}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-10">
              <h2 className="text-[26px] font-normal leading-[1.15] text-[var(--color-text)]">
                {formTitle}
              </h2>

              {submitted ? (
                <div className="mt-5 rounded-[var(--radius-control)] border border-[var(--color-success-border)] bg-[var(--color-success-bg)] p-5 text-sm text-[var(--color-success)]">
                  <p className="font-medium">Thank you, {name}.</p>
                  <p className="mt-1">
                    Your enquiry has been received. Our team will respond during office hours ({AGENCY_INFO.officeHours}).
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
                <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                  <FormField
                    id="contact-name"
                    label="Full name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={errors.name}
                    placeholder="Your name"
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      id="contact-email"
                      label="Email address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                    <FormField
                      id="contact-phone"
                      label="Phone / WhatsApp number"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      error={errors.phone}
                      placeholder="+91 98..."
                    />
                  </div>
                  <FormField
                    id="contact-message"
                    as="textarea"
                    label="Trip details or questions"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    error={errors.message}
                    placeholder="Where would you like to go, approximate dates, and number of travellers?"
                  />
                  {submitError && (
                    <p role="alert" className="text-xs font-medium text-[var(--color-error)]">
                      {submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[50px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-primary)] bg-[var(--color-primary)] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
                  >
                    {submitting ? "Sending..." : "Send enquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
