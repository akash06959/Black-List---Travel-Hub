import Link from "next/link";
import type { TravelPackage } from "@/data/travel";

interface PackageCardProps {
  pkg: TravelPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-primary)]">
      <Link
        href={`/packages/${pkg.slug}`}
        className="block aspect-[16/10] w-full overflow-hidden bg-[var(--color-section-warm)]"
      >
        <img
          src={pkg.coverImage}
          alt={pkg.coverImageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]">
            {pkg.destinationName}
          </span>
          <span className="font-medium text-[var(--color-muted)]">{pkg.duration}</span>
        </div>

        <h3 className="mt-2.5 text-[23px] leading-[1.25] text-[var(--color-text)]">
          <Link href={`/packages/${pkg.slug}`} className="transition-colors hover:text-[var(--color-primary)]">
            {pkg.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{pkg.places}</p>

        <div className="mt-auto pt-6">
          <div className="flex items-end justify-between gap-4 border-t border-[var(--color-border)] pt-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                Starting guidance
              </p>
              <p className="mt-0.5 text-lg font-semibold leading-tight text-[var(--color-text)]">
                {pkg.priceDisplay}
              </p>
            </div>
            <Link
              href={`/packages/${pkg.slug}`}
              className="inline-flex min-h-[42px] shrink-0 items-center rounded-[var(--radius-control)] border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-section-sage)]"
            >
              View Package
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
