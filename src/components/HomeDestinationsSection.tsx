"use client";

import Link from "next/link";
import Image from "next/image";
import { SecondaryButton } from "@/components/Buttons";
import { SectionHeading } from "@/components/SectionHeading";
import { useSiteContent, useSiteText } from "@/components/SiteContentProvider";
import { destinationHref } from "@/lib/links";

export function HomeDestinationsSection() {
  const { destinations } = useSiteContent();
  const eyebrow = useSiteText("home.destinations.eyebrow", "Destinations");
  const title = useSiteText("home.destinations.title", "The South, seen differently");
  const description = useSiteText(
    "home.destinations.description",
    "Considered stays, quieter routes, and enough time to experience each place properly."
  );

  return (
    <section
      id="destinations"
      className="border-b border-[var(--color-border)] bg-[var(--color-section-warm)]"
    >
      <div className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 md:py-32 lg:px-8">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={
            <SecondaryButton href="/destinations">View all destinations</SecondaryButton>
          }
        />

        <div className="mt-16 space-y-16 md:space-y-20">
          {destinations.map((destination, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={destination.slug}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <Link
                  href={destinationHref(destination.slug)}
                  className={`group relative block aspect-[4/3] overflow-hidden border border-[var(--color-border)] bg-[var(--color-soft-accent)] shadow-[var(--shadow-image)] lg:col-span-6 lg:aspect-[16/10] ${
                    isReversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={destination.image}
                    alt={destination.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                    fill
                    sizes="(max-width: 1024px) 100vw, (max-width: 1440px) 50vw, 680px"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 border border-white/25"
                  />
                </Link>

                <div className={`lg:col-span-6 lg:px-4 ${isReversed ? "lg:order-1" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-px w-7 bg-[var(--color-accent)]" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                      {destination.region} · 0{idx + 1}
                    </p>
                  </div>
                  <h3 className="mt-5 text-[36px] font-normal leading-[1.02] tracking-[-0.02em] text-[var(--color-text)] md:text-[48px]">
                    <Link
                      href={destinationHref(destination.slug)}
                      className="transition-colors duration-300 hover:text-[var(--color-accent)]"
                    >
                      {destination.name}
                    </Link>
                  </h3>
                  <p className="mt-5 max-w-md text-[15px] leading-[1.85] text-[var(--color-muted)] md:text-base">
                    {destination.tagline}
                  </p>

                  <div className="mt-9">
                    <Link
                      href={destinationHref(destination.slug)}
                      className="editorial-link text-[var(--color-accent)] transition-colors duration-300 hover:text-[var(--color-text)]"
                    >
                      Explore {destination.name}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
