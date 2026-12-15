import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PackageGrid } from "@/components/PackageGrid";
import { EmptyState } from "@/components/FeedbackStates";
import { WhatsAppEnquiryButton } from "@/components/WhatsAppEnquiryButton";
import { DestinationCarousel, type DestinationSlide } from "@/components/DestinationCarousel";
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

  const rawSlides: DestinationSlide[] = [
    {
      src: destination.image,
      alt: destination.imageAlt,
      caption: destination.tagline,
    },
    ...packages.map((pkg) => ({
      src: pkg.coverImage,
      alt: pkg.coverImageAlt,
      caption: `${pkg.destinationName} · ${pkg.name}`,
    })),
    ...(destination.slug === "tamil-nadu"
      ? [
          {
            src: "/images/hero/hero-tamil-nadu.jpg",
            alt: "Shore Temple stone monument on the coast of Mahabalipuram, Tamil Nadu",
            caption: "Mahabalipuram · Coastal Stone Heritage",
          },
        ]
      : []),
  ];

  const seenSrcs = new Set<string>();
  const uniqueSlides = rawSlides.filter((slide) => {
    if (seenSrcs.has(slide.src)) return false;
    seenSrcs.add(slide.src);
    return true;
  });

  // Lead the Kerala gallery with its former slides 5–7 (Varkala, Kochi, Wayanad),
  // followed by the remaining images in their original order.
  const carouselSlides =
    destination.slug === "kerala" && uniqueSlides.length > 4
      ? [...uniqueSlides.slice(4), ...uniqueSlides.slice(0, 4)]
      : uniqueSlides;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Split Destination Front: Editorial Copy + Image Carousel */}
        <section className="border-b border-[var(--color-border)] bg-[var(--color-section-warm)]">
          <div className="mx-auto grid max-w-[var(--content-width)] items-center gap-10 px-5 py-16 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-28">
            <div className="lg:col-span-5">
              <nav aria-label="Breadcrumb" className="mb-7 text-[10px] uppercase tracking-[0.16em] text-[var(--color-muted)]">
                <Link href="/destinations" className="transition-colors hover:text-[var(--color-accent)]">
                  Destinations
                </Link>
                <span className="mx-2 opacity-60">/</span>
                <span className="text-[var(--color-text)]">{destination.name}</span>
              </nav>

              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  {destination.region} · Destination Guide
                </p>
              </div>
              <h1 className="mt-4 text-[46px] font-normal leading-[1.02] tracking-[-0.025em] text-[var(--color-text)] sm:text-[56px] lg:text-[64px]">
                {destination.name}
              </h1>
              <p className="mt-5 text-[15px] leading-[1.8] text-[var(--color-muted)] md:text-[17px]">
                {destination.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {packages.length > 0 && (
                  <a
                    href="#packages"
                    className="inline-flex min-h-[46px] items-center justify-center border border-[var(--color-primary)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)]"
                  >
                    Explore {packages.length} {destination.name} journeys
                  </a>
                )}
                <WhatsAppEnquiryButton
                  label={`Plan a custom ${destination.name} trip`}
                  customNote={`Interested in a custom ${destination.name} journey.`}
                  variant="secondary"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <DestinationCarousel slides={carouselSlides} />
            </div>
          </div>
        </section>

        {/* Destination Key Facts & Sub-region Strip */}
        <section className="border-b border-white/10 bg-[var(--color-primary)] text-white">
          <div className="mx-auto grid max-w-[var(--content-width)] gap-7 px-5 py-10 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-12">
            <div className="lg:col-span-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-soft)]">
                Best time to visit
              </p>
              <p className="mt-2 text-sm leading-[1.7] text-[var(--color-on-primary-body)]">
                {destination.bestTimeToVisit}
              </p>
            </div>

            <div className="border-t border-white/15 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-soft)]">
                Signature highlights
              </p>
              <p className="mt-2 text-sm leading-[1.7] text-[var(--color-on-primary-body)]">
                {destination.highlights.join(" · ")}
              </p>
            </div>

            <div className="border-t border-white/15 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-soft)]">
                Explore by region
              </p>
              {packages.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {packages.map((pkg) => (
                    <Link
                      key={pkg.slug}
                      href={`/packages/${pkg.slug}`}
                      className="border border-white/25 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/90 transition-colors duration-300 hover:border-[var(--color-accent-soft)] hover:text-[var(--color-accent-soft)]"
                    >
                      {pkg.destinationName}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm leading-[1.7] text-[var(--color-on-primary-body)]">
                  Bespoke multi-stop routes tailored to your dates.
                </p>
              )}
            </div>
          </div>
        </section>

        <section id="packages" className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[var(--color-border)] pb-10 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Sample itineraries
                </p>
              </div>
              <h2 className="mt-3 text-[32px] font-normal leading-[1.1] text-[var(--color-text)] md:text-[40px]">
                Packages in {destination.name}
              </h2>
              <p className="mt-2 text-sm leading-[1.7] text-[var(--color-muted)]">
                Select any itinerary below to view day-by-day details and inclusions.
              </p>
            </div>
            <WhatsAppEnquiryButton
              label={`Ask about ${destination.name}`}
              customNote={`Interested in travelling to ${destination.name}.`}
              variant="secondary"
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
