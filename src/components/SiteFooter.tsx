"use client";

import Image from "next/image";
import Link from "next/link";
import { AGENCY_INFO } from "@/data/travel";
import { useSiteText } from "@/components/SiteContentProvider";
import { buildTelUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  const eyebrow = useSiteText("footer.eyebrow", "Black List Travel Hub");
  const heading = useSiteText(
    "footer.heading",
    "Your travel is our responsibility."
  );
  const cta = useSiteText("footer.cta", "Plan your journey");
  const description = useSiteText(
    "footer.description",
    "Private, well-paced journeys across Kerala and Tamil Nadu, planned by a dedicated trip curator."
  );

  return (
    <footer className="border-t border-white/10 bg-[var(--color-primary)] text-[var(--color-on-primary-body)]">
      <div className="mx-auto w-full max-w-[var(--content-width)] px-5 pb-10 pt-16 sm:px-6 md:pt-20 lg:px-8">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
              {eyebrow}
            </p>
            <p className="mt-4 max-w-xl font-[family-name:var(--font-serif)] text-[34px] font-normal leading-[1.08] text-white md:text-[44px]">
              {heading}
            </p>
          </div>
          <Link
            href="/contact"
            className="editorial-link shrink-0 text-[var(--color-accent-soft)] transition-colors duration-300 hover:text-white"
          >
            {cta}
          </Link>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              aria-label="Black List Travel Hub — home"
              className="inline-flex items-center"
            >
              <Image
                src="/images/logo/black-list-logo.png"
                alt="Black List Travel Hub"
                width={640}
                height={320}
                className="h-14 w-auto rounded-[4px] sm:h-16"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-[var(--color-on-primary-muted)]">
              {description}
            </p>
            <p className="mt-5 text-xs leading-relaxed text-[var(--color-on-primary-muted)]">
              {AGENCY_INFO.address}
              <br />
              {AGENCY_INFO.officeHours}
            </p>
          </div>

          <div className="lg:col-span-2 lg:col-start-5">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-soft)]">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-on-primary-body)]">
              <li>
                <Link href="/destinations" className="transition-colors hover:text-white">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/packages" className="transition-colors hover:text-white">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/track" className="transition-colors hover:text-white">
                  Track Enquiry
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-soft)]">
              Destinations
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-on-primary-body)]">
              <li>
                <Link href="/destinations/kerala" className="transition-colors hover:text-white">
                  Kerala
                </Link>
              </li>
              <li>
                <Link href="/destinations/tamil-nadu" className="transition-colors hover:text-white">
                  Tamil Nadu
                </Link>
              </li>
              <li>
                <Link href="/account" className="transition-colors hover:text-white">
                  Customer Enquiries
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-soft)]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-on-primary-body)]">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-accent-soft)] transition-colors hover:text-white"
                >
                  Enquire on WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${AGENCY_INFO.email}`} className="transition-colors hover:text-white">
                  {AGENCY_INFO.email}
                </a>
              </li>
              {AGENCY_INFO.phones.map((phone) => (
                <li key={phone}>
                  <a href={buildTelUrl(phone)} className="transition-colors hover:text-white">
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/auth/sign-in" className="transition-colors hover:text-white">
                  Sign in
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pb-2 pr-16 pt-6 text-[11px] uppercase tracking-[0.1em] text-[var(--color-on-primary-muted)] sm:flex-row sm:items-center sm:justify-between sm:pr-24">
          <p>© {new Date().getFullYear()} {AGENCY_INFO.name}</p>
          <div className="flex gap-6">
            <Link href="/about" className="transition-colors hover:text-white">
              Service Terms
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Privacy &amp; Enquiry Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
