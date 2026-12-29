import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SecondaryButton } from "@/components/Buttons";
import { SiteImage } from "@/components/SiteImage";
import { WhatsAppEnquiryButton } from "@/components/WhatsAppEnquiryButton";
import { AboutApproachSection } from "@/components/AboutApproachSection";
import { SiteText } from "@/components/SiteText";
import { AGENCY_INFO } from "@/data/travel";
import { buildTelUrl } from "@/lib/whatsapp";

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
          <div className="mx-auto grid max-w-[var(--content-width)] items-center gap-10 px-5 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  <SiteText k="about.hero.eyebrow" fallback={`About ${AGENCY_INFO.name}`} />
                </p>
              </div>
              <h1 className="mt-4 text-[40px] font-normal leading-[1.02] text-[var(--color-text)] md:text-[54px]">
                <SiteText
                  k="about.hero.heading"
                  fallback="Practical trip planning, handled by real people."
                />
              </h1>
              <p className="mt-5 max-w-lg text-[15px] leading-[1.8] text-[var(--color-muted)] md:text-base">
                <SiteText
                  k="about.hero.description"
                  fallback="Based around Kerala and Tamil Nadu, we create private, well-paced journeys for families, couples, and groups—with clear planning and one dedicated trip curator."
                />
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <WhatsAppEnquiryButton label="Message us on WhatsApp" />
                <SecondaryButton href="/packages">Browse packages</SecondaryButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-[var(--color-border)] bg-[var(--color-soft-accent)] shadow-[var(--shadow-image)]">
                <SiteImage
                  imageKey="about.hero"
                  fallback="/images/about/agency-studio.jpg"
                  alt="Mountain highway winding through the Himalayas"
                  className="h-full w-full object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  preload
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-white/25"
                />
              </div>
            </div>
          </div>
        </section>

        <AboutApproachSection />

        <section className="mx-auto max-w-[var(--content-width)] px-5 pb-20 sm:px-6 lg:px-8 lg:pb-28">
          <div className="border-t border-[var(--color-border)] pt-12">
            <h2 className="text-[28px] font-normal leading-[1.15] text-[var(--color-text)]">
              <SiteText
                k="about.contact.heading"
                fallback="Office & contact details"
              />
            </h2>
            <dl className="mt-8 grid gap-8 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                  Address
                </dt>
                <dd className="mt-2.5 leading-[1.7] text-[var(--color-text)]">{AGENCY_INFO.address}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                  Phone &amp; WhatsApp
                </dt>
                <dd className="mt-2.5 leading-[1.7] text-[var(--color-text)]">
                  {AGENCY_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={buildTelUrl(phone)}
                      className="block transition-colors hover:text-[var(--color-accent)]"
                    >
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                  Hours
                </dt>
                <dd className="mt-2.5 leading-[1.7] text-[var(--color-text)]">{AGENCY_INFO.officeHours}</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
