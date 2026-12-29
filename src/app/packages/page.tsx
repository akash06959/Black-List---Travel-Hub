import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PackagesPageContent } from "@/components/PackagesPageContent";
import { LoadingState } from "@/components/FeedbackStates";
import { SiteText } from "@/components/SiteText";

export const metadata: Metadata = {
  title: "Travel Packages",
  description:
    "Browse premium Kerala travel packages by duration, travel style, and starting budget.",
};

export default function PackagesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[var(--content-width)] flex-1 px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl border-b border-[var(--color-border)] pb-12">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              <SiteText k="packages.header.eyebrow" fallback="Packages" />
            </p>
          </div>
          <h1 className="mt-4 text-[40px] font-normal leading-[1.02] text-[var(--color-text)] md:text-[56px]">
            <SiteText k="packages.header.title" fallback="Compare Kerala journeys" />
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-[var(--color-muted)] md:text-base">
            <SiteText
              k="packages.header.description"
              fallback="Every journey includes a considered route, clear inclusions, handpicked stays, and tailored pricing."
            />
          </p>
        </div>

        <div className="mt-14">
          <Suspense fallback={<LoadingState message="Loading packages..." />}>
            <PackagesPageContent />
          </Suspense>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
