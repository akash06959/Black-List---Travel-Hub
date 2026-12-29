"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { useSiteContent, useSiteText } from "@/components/SiteContentProvider";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FleetSection() {
  const { vehicles } = useSiteContent();
  const eyebrow = useSiteText("home.vehicles.eyebrow", "Our vehicles");
  const title = useSiteText(
    "home.vehicles.title",
    "Pickup & drop available across Kerala"
  );
  const description = useSiteText(
    "home.vehicles.description",
    "From a 5-seater car to a 17-seat Traveller or Urbania, for airport transfers and multi-day routes."
  );

  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-section-warm)]">
      <div className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 md:py-32 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {vehicles.map((vehicle) => (
            <article
              key={vehicle.id}
              className="group flex h-full flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-500 hover:-translate-y-1 hover:border-[var(--color-accent-soft)] hover:shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-soft-accent)]">
                <Image
                  src={vehicle.image}
                  alt={vehicle.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-8">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[26px] font-normal leading-[1.1] text-[var(--color-text)]">
                        {vehicle.name}
                      </h3>
                      <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[var(--color-muted)]">
                        {vehicle.modelName}
                      </p>
                    </div>
                    <span className="shrink-0 border border-[var(--color-accent-soft)] px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]">
                      {vehicle.capacity}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text)]">
                    <li className="flex items-center gap-3">
                      <span aria-hidden="true" className="h-px w-3 bg-[var(--color-accent)]" />
                      <span>{vehicle.climate}</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span aria-hidden="true" className="h-px w-3 bg-[var(--color-accent)]" />
                      <span>{vehicle.seating}</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span aria-hidden="true" className="h-px w-3 bg-[var(--color-accent)]" />
                      <span>{vehicle.luggage}</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    undefined,
                    `Checking availability for ${vehicle.name} (${vehicle.modelName}, ${vehicle.capacity}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link mt-9 text-[var(--color-accent)] transition-colors duration-300 hover:text-[var(--color-text)]"
                >
                  Check availability
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
