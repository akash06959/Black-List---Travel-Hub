import { FLEET_VEHICLES } from "@/data/travel";
import { SectionHeading } from "@/components/SectionHeading";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FleetSection() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-section-warm)]">
      <div className="mx-auto max-w-[var(--content-width)] px-5 py-14 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Our vehicles"
          title="Pickup & drop available across Kerala"
          description="From a 5-seater car to a 17-seat Traveller or Urbania, choose the vehicle that fits your group for airport pickups, drops, and multi-day trips."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {FLEET_VEHICLES.map((vehicle) => (
            <div
              key={vehicle.id}
              className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[22px] leading-snug text-[var(--color-text)]">
                    {vehicle.name}
                  </h3>
                  <span className="rounded-[var(--radius-control)] border border-[var(--color-badge-new-border)] bg-[var(--color-soft-accent)] px-2.5 py-0.5 text-xs font-medium text-[var(--color-primary)]">
                    {vehicle.capacity}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  {vehicle.bestFor}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[var(--color-border)] pt-4 text-xs font-medium text-[var(--color-text)]">
                  <li className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
                    <span>{vehicle.climate}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
                    <span>{vehicle.seating}</span>
                  </li>
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(undefined, `Checking availability for ${vehicle.name} (${vehicle.capacity}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[40px] items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border)] px-4 py-2 text-xs font-medium text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-section-sage)]"
              >
                Check availability
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
