import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ImageGallery } from "@/components/ImageGallery";
import { ItineraryList } from "@/components/ItineraryList";
import { InclusionList } from "@/components/InclusionList";
import { EnquiryPanel } from "@/components/EnquiryPanel";
import { PUBLIC_PACKAGES, getPackageBySlug } from "@/data/travel";

export function generateStaticParams() {
  return PUBLIC_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    return { title: "Package not found" };
  }
  return {
    title: pkg.name,
    description: pkg.overview,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* 1. Package Hero */}
        <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[var(--color-muted)]">
              <Link href="/packages" className="hover:text-[var(--color-primary)]">
                Packages
              </Link>
              <span className="mx-2">/</span>
              <Link
                href={`/destinations/${pkg.destinationSlug}`}
                className="hover:text-[var(--color-primary)]"
              >
                {pkg.destinationName}
              </Link>
              <span className="mx-2">/</span>
              <span>{pkg.name}</span>
            </nav>

            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-primary)]">
                  {pkg.destinationName} · {pkg.duration}
                </p>
                <h1 className="mt-2 text-[34px] leading-tight text-[var(--color-text)] md:text-[44px]">
                  {pkg.name}
                </h1>
                <p className="mt-2 text-base font-medium text-[var(--color-muted)]">
                  {pkg.places}
                </p>
                <div className="mt-5 inline-block rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3">
                  <p className="text-lg font-semibold text-[var(--color-text)]">
                    {pkg.priceDisplay}
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">{pkg.priceCondition}</p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-soft-accent)]">
                  <img
                    src={pkg.coverImage}
                    alt={pkg.coverImageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content + Enquiry Panel */}
        <div className="mx-auto grid max-w-[var(--content-width)] gap-10 px-5 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="space-y-12 lg:col-span-8">
            {/* 2. Overview */}
            <section>
              <h2 className="text-[28px] text-[var(--color-text)]">Trip overview</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-muted)]">
                {pkg.overview}
              </p>
              <p className="mt-3 text-sm text-[var(--color-text)]">
                <span className="font-semibold">Best suited for:</span> {pkg.suitableFor}
              </p>
            </section>

            {/* 3. Photo gallery */}
            {pkg.gallery.length > 0 && (
              <section>
                <h2 className="mb-4 text-[28px] text-[var(--color-text)]">Destination gallery</h2>
                <ImageGallery images={pkg.gallery} />
              </section>
            )}

            {/* 4. Itinerary */}
            <section>
              <h2 className="mb-4 text-[28px] text-[var(--color-text)]">Day-by-day itinerary</h2>
              <ItineraryList days={pkg.itinerary} />
            </section>

            {/* 5. Inclusions and exclusions */}
            <section>
              <h2 className="mb-4 text-[28px] text-[var(--color-text)]">
                Inclusions &amp; exclusions
              </h2>
              <InclusionList inclusions={pkg.inclusions} exclusions={pkg.exclusions} />
            </section>

            {/* 6. Important information */}
            <section className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h2 className="text-[24px] text-[var(--color-text)]">Important information</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--color-muted)]">
                {pkg.importantInfo.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* 7. Enquiry panel */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-6">
              <EnquiryPanel
                packageSlug={pkg.slug}
                packageName={pkg.name}
                duration={pkg.duration}
                priceDisplay={pkg.priceDisplay}
                priceCondition={pkg.priceCondition}
              />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
