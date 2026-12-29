import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { DestinationsPageContent } from "@/components/DestinationsPageContent";
import { SiteText } from "@/components/SiteText";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore curated Kerala and Tamil Nadu destinations, seasonal guidance, and private travel packages.",
};

export default function DestinationsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[var(--content-width)] flex-1 px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl border-b border-[var(--color-border)] pb-12">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              <SiteText k="destinations.header.eyebrow" fallback="Destinations" />
            </p>
          </div>
          <h1 className="mt-4 text-[40px] font-normal leading-[1.02] text-[var(--color-text)] md:text-[56px]">
            <SiteText
              k="destinations.header.title"
              fallback="Where would you like to go?"
            />
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-[var(--color-muted)] md:text-base">
            <SiteText
              k="destinations.header.description"
              fallback="Select a destination to see seasonal guidance, highlights, and available packages."
            />
          </p>
        </div>

        <div className="mt-14">
          <DestinationsPageContent />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
