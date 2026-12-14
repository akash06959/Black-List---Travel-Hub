"use client";

import { useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { AGENCY_INFO, PUBLIC_PACKAGES } from "@/data/travel";
import { getFirestoreDb } from "@/lib/firebase";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function HomeBookingSection() {
  const [selectedPackage, setSelectedPackage] = useState(PUBLIC_PACKAGES[0]?.slug ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const chosenPkg = PUBLIC_PACKAGES.find((p) => p.slug === selectedPackage);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const db = getFirestoreDb();
      if (db) {
        await addDoc(collection(db, "enquiries"), {
          customerName: name.trim(),
          customerEmail: email.trim(),
          customerPhone: phone.trim(),
          packageSlug: selectedPackage,
          packageName: chosenPkg?.name ?? "Custom Kerala Trip",
          travelDates: travelDate.trim() || "Flexible",
          travellers: Number(travellers) || 2,
          notes: message.trim(),
          status: "New",
          source: "homepage-inline-form",
          createdAt: serverTimestamp(),
        });
      }
      setSubmitted(true);
    } catch {
      setError("Could not save right now. Please message us on WhatsApp or call directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="book-a-tour" className="bg-[var(--color-background)]">
      <div className="mx-auto max-w-[var(--content-width)] px-5 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-10 rounded-[var(--radius-card)] bg-[var(--color-primary)] p-7 text-white sm:p-10 lg:grid-cols-12 lg:items-start lg:p-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-on-primary-muted)]">
              Book your trip
            </p>
            <h2 className="mt-2.5 text-[28px] leading-tight text-white md:text-[38px]">
              Send a booking request
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-on-primary-body)] md:text-base">
              Choose a tour, share your travel date and group size, and we will confirm availability and vehicle options with you.
            </p>

            <div className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-[var(--color-on-primary-body)]">
              <p>
                <span className="text-white/70">Call / WhatsApp:</span>{" "}
                <a href={`tel:${AGENCY_INFO.phone.replace(/\s+/g, "")}`} className="font-medium text-white hover:underline">
                  {AGENCY_INFO.phone}
                </a>
              </p>
              <p className="text-xs text-[var(--color-on-primary-muted)]">{AGENCY_INFO.responseNote}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(chosenPkg?.name, message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] bg-white px-5 py-2 text-sm font-medium text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary-tint-hover)]"
              >
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${AGENCY_INFO.phone.replace(/\s+/g, "")}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-control)] border border-white/40 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Call {AGENCY_INFO.phone}
              </a>
            </div>
          </div>

          <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-[var(--color-text)] sm:p-7 lg:col-span-7">
            {submitted ? (
              <div className="space-y-4">
                <div className="rounded-[var(--radius-control)] border border-[var(--color-success-border)] bg-[var(--color-success-bg)] p-4 text-sm text-[var(--color-success)]">
                  <p className="font-medium">Booking request received.</p>
                  <p className="mt-1">
                    We have noted your request for <strong>{chosenPkg?.name ?? "your Kerala trip"}</strong> and will get back to you shortly.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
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
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="home-tour" className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                    Choose a tour
                  </label>
                  <select
                    id="home-tour"
                    value={selectedPackage}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-text)]"
                  >
                    {PUBLIC_PACKAGES.map((pkg) => (
                      <option key={pkg.slug} value={pkg.slug}>
                        {pkg.name} ({pkg.duration})
                      </option>
                    ))}
                    <option value="custom">Custom Kerala itinerary / Pickup &amp; drop only</option>
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="home-name" className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      Full name *
                    </label>
                    <input
                      id="home-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 min-h-[42px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-text)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-phone" className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="home-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="mt-1.5 min-h-[42px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-text)]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="home-email" className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      Email
                    </label>
                    <input
                      id="home-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[42px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-text)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-date" className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      Travel date
                    </label>
                    <input
                      id="home-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="mt-1.5 min-h-[42px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-text)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-travellers" className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      Travellers
                    </label>
                    <input
                      id="home-travellers"
                      type="number"
                      min={1}
                      max={30}
                      value={travellers}
                      onChange={(e) => setTravellers(e.target.value)}
                      className="mt-1.5 min-h-[42px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-text)]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="home-message" className="block text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                    Message (optional)
                  </label>
                  <textarea
                    id="home-message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Pickup city, vehicle preference (e.g. Traveller, Urbania), or special requests..."
                    className="mt-1.5 w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-sm text-[var(--color-text)]"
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
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-primary)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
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
