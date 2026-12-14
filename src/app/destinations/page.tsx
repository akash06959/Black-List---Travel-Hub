import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DestinationsBrowser } from "@/components/DestinationsBrowser";
import { DESTINATIONS } from "@/data/travel";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore curated Kerala and Tamil Nadu destinations, seasonal guidance, and private travel packages.",
};

export default function DestinationsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[var(--content-width)] flex-1 px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-primary)]">
            Destinations
          </p>
          <h1 className="mt-2 text-[34px] leading-tight text-[var(--color-text)] md:text-[44px]">
            Where would you like to go?
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
            Select a destination to see seasonal guidance, highlights, and available packages.
          </p>
        </div>

        <div className="mt-8">
          <DestinationsBrowser destinations={DESTINATIONS} />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
