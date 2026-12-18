import Link from "next/link";
import Image from "next/image";
import type { Destination } from "@/data/travel";
import { destinationHref } from "@/lib/links";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link
      href={destinationHref(destination.slug)}
      className="group flex h-full flex-col overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-500 hover:-translate-y-1 hover:border-[var(--color-accent-soft)] hover:shadow-[var(--shadow-card)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-soft-accent)]">
        <Image
          src={destination.image}
          alt={destination.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>
      <div className="flex flex-1 flex-col p-8 md:p-9">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
          {destination.region}
        </p>
        <h3 className="mt-4 text-[30px] font-normal leading-[1.12] text-[var(--color-text)] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
          {destination.name}
        </h3>
        <span
          aria-hidden="true"
          className="mt-8 block h-px w-10 bg-[var(--color-accent)] transition-[width] duration-500 ease-out group-hover:w-20"
        />
      </div>
    </Link>
  );
}
