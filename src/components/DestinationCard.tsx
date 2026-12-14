import Link from "next/link";
import type { Destination } from "@/data/travel";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group block overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-primary)]"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--color-soft-accent)]">
        <img
          src={destination.image}
          alt={destination.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-muted)]">
          {destination.region}
        </p>
        <h3 className="mt-1 text-xl text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
          {destination.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
          {destination.tagline}
        </p>
      </div>
    </Link>
  );
}
