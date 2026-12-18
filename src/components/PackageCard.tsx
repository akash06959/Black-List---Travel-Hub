import Link from "next/link";
import Image from "next/image";
import type { TravelPackage } from "@/data/travel";
import { packageHref } from "@/lib/links";

interface PackageCardProps {
  pkg: TravelPackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const href = packageHref(pkg.slug);
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-500 hover:-translate-y-1 hover:border-[var(--color-accent-soft)] hover:shadow-[var(--shadow-card)]">
      <Link
        href={href}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[var(--color-section-warm)]"
      >
        <Image
          src={pkg.coverImage}
          alt={pkg.coverImageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute bottom-4 left-4 border border-white/30 bg-black/25 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-sm">
          {pkg.duration}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-8 md:p-9">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
          {pkg.destinationName}
        </p>

        <h3 className="mt-4 text-[28px] font-normal leading-[1.12] text-[var(--color-text)]">
          <Link
            href={href}
            className="transition-colors duration-300 hover:text-[var(--color-accent)]"
          >
            {pkg.name}
          </Link>
        </h3>

        <div className="mt-auto pt-10">
          <div className="flex items-end justify-between gap-4 border-t border-[var(--color-border)] pt-6">
            <div>
              <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Starting
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-serif)] text-[26px] leading-none text-[var(--color-text)]">
                {pkg.priceDisplay}
              </p>
            </div>
            <Link
              href={href}
              className="editorial-link pb-1 text-[var(--color-text)] transition-colors duration-300 hover:text-[var(--color-accent)]"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
