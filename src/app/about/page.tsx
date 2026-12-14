import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SecondaryButton } from "@/components/Buttons";
import { WhatsAppEnquiryButton } from "@/components/WhatsAppEnquiryButton";
import { AGENCY_INFO, AGENCY_STRENGTHS } from "@/data/travel";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how Black List Travel Hub curates premium Kerala and Tamil Nadu journeys with local knowledge and direct planner support.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="mx-auto grid max-w-[var(--content-width)] items-center gap-10 px-5 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-primary)]">
                About {AGENCY_INFO.name}
              </p>
              <h1 className="mt-2 text-[34px] leading-tight text-[var(--color-text)] md:text-[44px]">
                Practical trip planning, handled by real people.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
                Based around Kerala and Tamil Nadu, we create private, well-paced journeys for families, couples, and groups—with clear planning and one dedicated trip curator.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <WhatsAppEnquiryButton label="Message us on WhatsApp" />
                <SecondaryButton href="/packages">Browse packages</SecondaryButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-soft-accent)]">
                <img
                  src="/images/about/agency-studio.jpg"
                  alt="Mountain highway winding through the Himalayas"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[var(--content-width)] px-5 py-14 sm:px-6 lg:px-8">
          <h2 className="text-[28px] text-[var(--color-text)]">Our service approach</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {AGENCY_STRENGTHS.map((item) => (
              <div
                key={item.title}
                className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
              >
                <h3 className="text-xl text-[var(--color-text)]">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-muted)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">
            <h2 className="text-2xl text-[var(--color-text)]">Office &amp; contact details</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="font-medium text-[var(--color-text)]">Address</dt>
                <dd className="mt-1 text-[var(--color-muted)]">{AGENCY_INFO.address}</dd>
              </div>
              <div>
                <dt className="font-medium text-[var(--color-text)]">Phone &amp; WhatsApp</dt>
                <dd className="mt-1 text-[var(--color-muted)]">{AGENCY_INFO.phone}</dd>
              </div>
              <div>
                <dt className="font-medium text-[var(--color-text)]">Hours</dt>
                <dd className="mt-1 text-[var(--color-muted)]">{AGENCY_INFO.officeHours}</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
