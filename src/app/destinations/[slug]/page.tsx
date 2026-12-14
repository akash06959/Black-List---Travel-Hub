import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PackageGrid } from "@/components/PackageGrid";
import { EmptyState } from "@/components/FeedbackStates";
import { WhatsAppEnquiryButton } from "@/components/WhatsAppEnquiryButton";
import {
  DESTINATIONS,
  getDestinationBySlug,
  getPackagesByDestination,
} from "@/data/travel";

export function generateStaticParams() {
  return DESTINATIONS.map((dest) => ({ slug: dest.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    return { title: "Destination not found" };
  }
  return {
    title: destination.name,
    description: destination.description,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const packages = getPackagesByDestination(destination.slug);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="mx-auto grid max-w-[var(--content-width)] items-center gap-8 px-5 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
            <div className="lg:col-span-6">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[var(--color-muted)]">
                <Link href="/destinations" className="hover:text-[var(--color-primary)]">
                  Destinations
                </Link>
                <span className="mx-2">/</span>
                <span>{destination.name}</span>
              </nav>

              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-primary)]">
                {destination.region}
              </p>
              <h1 className="mt-2 text-[36px] leading-tight text-[var(--color-text)] md:text-[46px]">
                {destination.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
                {destination.description}
              </p>

              <div className="mt-6 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-text)]">
                  Best time to visit
                </p>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {destination.bestTimeToVisit}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {destination.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-soft-accent)] px-3 py-1 text-xs font-medium text-[var(--color-primary)]"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-soft-accent)]">
                <img
                  src={destination.image}
                  alt={destination.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[var(--content-width)] px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[28px] text-[var(--color-text)]">
                Packages in {destination.name}
              </h2>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Select any itinerary below to view day-by-day details and inclusions.
              </p>
            </div>
            <WhatsAppEnquiryButton
              label={`Ask about ${destination.name}`}
              customNote={`Interested in travelling to ${destination.name}.`}
            />
          </div>

          {packages.length > 0 ? (
            <PackageGrid packages={packages} />
          ) : (
            <EmptyState
              title={`No published packages for ${destination.name} yet`}
              description="Our team can still prepare a custom itinerary for this destination."
              action={
                <WhatsAppEnquiryButton
                  label={`Enquire about ${destination.name}`}
                  customNote={`Interested in a custom ${destination.name} trip.`}
                />
              }
            />
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
