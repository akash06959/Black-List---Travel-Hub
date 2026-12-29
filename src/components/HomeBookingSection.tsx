"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { AGENCY_INFO } from "@/data/travel";
import { useSiteContent, useSiteText } from "@/components/SiteContentProvider";
import { generateEnquiryReference } from "@/lib/content";
import { getFirebaseAuth, getFirestoreDb } from "@/lib/firebase";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

export function HomeBookingSection() {
  const { packages } = useSiteContent();
  const bookingEyebrow = useSiteText("home.booking.eyebrow", "Book your trip");
  const bookingTitle = useSiteText("home.booking.title", "Send a booking request");
  const bookingDescription = useSiteText(
    "home.booking.description",
    "Choose a tour, share your travel date and group size, and we will confirm availability and vehicle options with you."
  );
  const [selectedPackage, setSelectedPackage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [enquiryReference, setEnquiryReference] = useState("");

  const activeSlug = selectedPackage || packages[0]?.slug || "";
  const chosenPkg = packages.find((p) => p.slug === activeSlug);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }

    const referenceCode = generateEnquiryReference();

    setSubmitting(true);
    try {
      const db = getFirestoreDb();
      if (!db) {
        throw new Error("Firebase is not configured.");
      }
      const userId = getFirebaseAuth()?.currentUser?.uid;
      await setDoc(doc(db, "enquiries", referenceCode), {
        ...(userId ? { userId } : {}),
        customerName: name.trim(),
        customerEmail: email.trim(),
        customerPhone: phone.trim(),
        packageSlug: activeSlug,
        packageId: activeSlug,
        packageName: chosenPkg?.name ?? "Custom Kerala Trip",
        travelDates: travelDate.trim() || "Flexible",
        travellers: Number(travellers) || 2,
        notes: message.trim(),
        status: "New",
        createdAt: serverTimestamp(),
      });
      setEnquiryReference(referenceCode);
      setSubmitted(true);
    } catch (err) {
      console.error("Failed to save enquiry:", err);
      setError("Could not save right now. Please message us on WhatsApp or call directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="book-a-tour" className="bg-[var(--color-background)]">
      <div className="mx-auto max-w-[var(--content-width)] px-5 py-16 sm:px-6 md:py-28 lg:px-8">
        <div className="relative overflow-hidden border border-white/10 bg-[var(--color-primary)] p-8 text-white sm:p-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 lg:p-16">
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent-soft)]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                {bookingEyebrow}
              </p>
            </div>
            <h2 className="text-[34px] font-normal leading-[1.05] text-white md:text-[46px]">
              {bookingTitle}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-[var(--color-on-primary-body)] md:text-base">
              {bookingDescription}
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-7 text-sm text-[var(--color-on-primary-body)]">
              <div>
                <span className="text-white/55">Call / WhatsApp</span>
                <div className="mt-1 flex flex-col gap-1">
                  {AGENCY_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={buildTelUrl(phone)}
                      className="inline-block font-[family-name:var(--font-serif)] text-xl text-white hover:text-[var(--color-accent-soft)]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[var(--color-on-primary-muted)]">{AGENCY_INFO.responseNote}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(chosenPkg?.name, message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center border border-white bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] transition-colors duration-300 hover:border-[var(--color-accent-soft)] hover:bg-[var(--color-accent-soft)]"
              >
                Chat on WhatsApp
              </a>
              <a
                href={buildTelUrl(AGENCY_INFO.phone)}
                className="inline-flex min-h-[46px] items-center justify-center border border-white/35 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
              >
                Call us
              </a>
            </div>
          </div>

          <div className="mt-12 border border-[var(--color-border)] bg-[var(--color-surface)] p-7 text-[var(--color-text)] shadow-[var(--shadow-card)] sm:p-10 lg:col-span-7 lg:mt-0">
            {submitted ? (
              <div className="space-y-4">
                <div className="rounded-[var(--radius-control)] border border-[var(--color-success-border)] bg-[var(--color-success-bg)] p-4 text-sm text-[var(--color-success)]">
                  <p className="font-medium">Booking request received.</p>
                  <p className="mt-1">
                    We have noted your request for <strong>{chosenPkg?.name ?? "your Kerala trip"}</strong> and will get back to you shortly.
                  </p>
                  {enquiryReference && (
                    <p className="mt-3 border-t border-[var(--color-success-border)] pt-3">
                      Your enquiry number is{" "}
                      <strong className="font-mono tracking-wide">{enquiryReference}</strong>. Share it with us on call or WhatsApp so we can pull up your trip immediately.
                    </p>
                  )}
                  {enquiryReference && (
                    <Link
                      href={`/track?ref=${enquiryReference}`}
                      className="inline-block text-sm font-medium underline"
                    >
                      Track this enquiry
                    </Link>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEnquiryReference("");
                    setName("");
                    setEmail("");
                    setPhone("");
                    setTravelDate("");
                    setMessage("");
                  }}
                  className="text-xs font-medium text-[var(--color-primary)] hover:underline"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="home-tour" className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                    Choose a tour
                  </label>
                  <select
                    id="home-tour"
                    value={activeSlug}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                    className="mt-2 min-h-[46px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 text-sm text-[var(--color-text)] transition-colors duration-200 placeholder:text-[var(--color-placeholder)] hover:border-[var(--color-accent-soft)] focus:border-[var(--color-accent)] focus:outline-none"
                  >
                    {packages.map((pkg) => (
                      <option key={pkg.slug} value={pkg.slug}>
                        {pkg.name} ({pkg.duration})
                      </option>
                    ))}
                    <option value="custom">Custom Kerala itinerary / Pickup &amp; drop only</option>
                  </select>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="home-name" className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                      Full name *
                    </label>
                    <input
                      id="home-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 min-h-[46px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 text-sm text-[var(--color-text)] transition-colors duration-200 placeholder:text-[var(--color-placeholder)] hover:border-[var(--color-accent-soft)] focus:border-[var(--color-accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-phone" className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="home-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="mt-2 min-h-[46px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 text-sm text-[var(--color-text)] transition-colors duration-200 placeholder:text-[var(--color-placeholder)] hover:border-[var(--color-accent-soft)] focus:border-[var(--color-accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <label htmlFor="home-email" className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                      Email
                    </label>
                    <input
                      id="home-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 min-h-[46px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 text-sm text-[var(--color-text)] transition-colors duration-200 placeholder:text-[var(--color-placeholder)] hover:border-[var(--color-accent-soft)] focus:border-[var(--color-accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-date" className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                      Travel date
                    </label>
                    <input
                      id="home-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="mt-2 min-h-[46px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 text-sm text-[var(--color-text)] transition-colors duration-200 placeholder:text-[var(--color-placeholder)] hover:border-[var(--color-accent-soft)] focus:border-[var(--color-accent)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-travellers" className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                      Travellers
                    </label>
                    <input
                      id="home-travellers"
                      type="number"
                      min={1}
                      max={30}
                      value={travellers}
                      onChange={(e) => setTravellers(e.target.value)}
                      className="mt-2 min-h-[46px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 text-sm text-[var(--color-text)] transition-colors duration-200 placeholder:text-[var(--color-placeholder)] hover:border-[var(--color-accent-soft)] focus:border-[var(--color-accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="home-message" className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                    Message (optional)
                  </label>
                  <textarea
                    id="home-message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Pickup city, vehicle preference (e.g. Traveller, Urbania), or special requests..."
                    className="mt-2 w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-text)] transition-colors duration-200 placeholder:text-[var(--color-placeholder)] hover:border-[var(--color-accent-soft)] focus:border-[var(--color-accent)] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[var(--color-error)]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[50px] w-full items-center justify-center border border-[var(--color-primary)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
                >
                  {submitting ? "Sending request..." : "Send booking request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
