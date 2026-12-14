import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PackagesBrowser } from "@/components/PackagesBrowser";
import { LoadingState } from "@/components/FeedbackStates";
import { DESTINATIONS, PUBLIC_PACKAGES, TRAVEL_STYLES } from "@/data/travel";

export const metadata: Metadata = {
  title: "Travel Packages",
  description:
    "Browse premium Kerala travel packages by duration, travel style, and starting budget.",
};

export default function PackagesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[var(--content-width)] flex-1 px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-primary)]">
            Packages
          </p>
          <h1 className="mt-2 text-[34px] leading-tight text-[var(--color-text)] md:text-[44px]">
            Compare Kerala journeys
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)]">
            Every journey includes a considered route, clear inclusions, handpicked stays, and tailored pricing.
          </p>
        </div>

        <div className="mt-8">
          <Suspense fallback={<LoadingState message="Loading packages..." />}>
            <PackagesBrowser
              packages={PUBLIC_PACKAGES}
              destinations={DESTINATIONS}
              travelStyles={TRAVEL_STYLES.map((s) => s.title)}
            />
          </Suspense>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
