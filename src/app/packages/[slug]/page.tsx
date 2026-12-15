import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
        <section className="border-b border-[var(--color-border)] bg-[var(--color-section-warm)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 py-14 sm:px-6 lg:px-8 lg:py-24">
            <nav aria-label="Breadcrumb" className="mb-8 text-[10px] uppercase tracking-[0.16em] text-[var(--color-muted)]">
              <Link href="/packages" className="transition-colors hover:text-[var(--color-accent)]">
                Packages
              </Link>
              <span className="mx-2 opacity-60">/</span>
              <Link
                href={`/destinations/${pkg.destinationSlug}`}
                className="transition-colors hover:text-[var(--color-accent)]"
              >
                {pkg.destinationName}
              </Link>
              <span className="mx-2 opacity-60">/</span>
              <span className="text-[var(--color-text)]">{pkg.name}</span>
            </nav>

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    {pkg.destinationName} · {pkg.duration}
                  </p>
                </div>
                <h1 className="mt-4 text-[42px] font-normal leading-[1.02] tracking-[-0.02em] text-[var(--color-text)] md:text-[58px]">
                  {pkg.name}
                </h1>
                <p className="mt-4 text-[15px] font-medium leading-relaxed text-[var(--color-muted)] md:text-[17px]">
                  {pkg.places}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6 border-y border-[var(--color-border)] py-5">
                  <div className="border-l border-[var(--color-accent)] pl-5">
                    <p className="font-[family-name:var(--font-serif)] text-[30px] leading-none text-[var(--color-text)]">
                      {pkg.priceDisplay}
                    </p>
                    <p className="mt-1.5 text-[11px] text-[var(--color-muted)]">{pkg.priceCondition}</p>
                  </div>
                  <span className="border border-[var(--color-accent-soft)] bg-[var(--color-surface)] px-3.5 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    {pkg.travelStyle}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden border border-[var(--color-border)] bg-[var(--color-soft-accent)] shadow-[var(--shadow-image)]">
                  <Image
                    src={pkg.coverImage}
                    alt={pkg.coverImageAlt}
                    className="h-full w-full object-cover"
                    fill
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
          </div>
        </section>

        {/* Main Content + Enquiry Panel */}
        <div className="mx-auto grid max-w-[var(--content-width)] gap-14 px-5 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="space-y-14 lg:col-span-8">
            {/* 2. Overview */}
            <section className="border-t border-[var(--color-border)] pt-10">
              <h2 className="text-[30px] font-normal leading-[1.15] text-[var(--color-text)]">Trip overview</h2>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.85] text-[var(--color-muted)]">
                {pkg.overview}
              </p>
              <p className="mt-6 text-sm leading-[1.8] text-[var(--color-text)]">
                <span className="mr-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                  Best suited for
                </span>
                {pkg.suitableFor}
              </p>
            </section>

            {/* 3. Photo gallery */}
            {pkg.gallery.length > 0 && (
              <section className="border-t border-[var(--color-border)] pt-10">
                <h2 className="mb-6 text-[30px] font-normal leading-[1.15] text-[var(--color-text)]">Destination gallery</h2>
                <ImageGallery images={pkg.gallery} />
              </section>
            )}

            {/* 4. Itinerary */}
            <section className="border-t border-[var(--color-border)] pt-10">
              <h2 className="mb-6 text-[30px] font-normal leading-[1.15] text-[var(--color-text)]">Day-by-day itinerary</h2>
              <ItineraryList days={pkg.itinerary} />
            </section>

            {/* 5. Inclusions and exclusions */}
            <section className="border-t border-[var(--color-border)] pt-10">
              <h2 className="mb-6 text-[30px] font-normal leading-[1.15] text-[var(--color-text)]">
                Inclusions &amp; exclusions
              </h2>
              <InclusionList inclusions={pkg.inclusions} exclusions={pkg.exclusions} />
            </section>

            {/* 6. Important information */}
            <section className="border-t border-[var(--color-border)] pt-10">
              <h2 className="text-[26px] font-normal leading-[1.15] text-[var(--color-text)]">Important information</h2>
              <ul className="mt-5 space-y-3.5 text-sm leading-[1.8] text-[var(--color-muted)]">
                {pkg.importantInfo.map((note) => (
                  <li key={note} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-[var(--color-accent)]" />
                    <span>{note}</span>
                  </li>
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
