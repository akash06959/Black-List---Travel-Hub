import Link from "next/link";
import { AGENCY_INFO } from "@/data/travel";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto w-full max-w-[var(--content-width)] px-5 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="font-[family-name:var(--font-serif)] text-xl text-[var(--color-text)]">
              {AGENCY_INFO.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--color-muted)]">
              {AGENCY_INFO.tagline} Private, well-paced journeys across Kerala and Tamil Nadu, planned by a dedicated trip curator.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[var(--color-muted)]">
              {AGENCY_INFO.address}
              <br />
              {AGENCY_INFO.officeHours}
            </p>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
              Explore
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[var(--color-muted)]">
              <li>
                <Link href="/destinations" className="hover:text-[var(--color-primary)]">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[var(--color-primary)]">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--color-primary)]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-primary)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
              Contact
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[var(--color-muted)]">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--color-primary)] hover:underline"
                >
                  Enquire on WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${AGENCY_INFO.email}`} className="hover:text-[var(--color-primary)]">
                  {AGENCY_INFO.email}
                </a>
              </li>
              <li>
                <span>{AGENCY_INFO.phone}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text)]">
              Account
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[var(--color-muted)]">
              <li>
                <Link href="/auth/sign-in" className="hover:text-[var(--color-primary)]">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-[var(--color-primary)]">
                  Customer Enquiries
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {AGENCY_INFO.name}. Private South India journeys.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-[var(--color-text)]">
              Service Terms
            </Link>
            <Link href="/contact" className="hover:text-[var(--color-text)]">
              Privacy &amp; Enquiry Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
