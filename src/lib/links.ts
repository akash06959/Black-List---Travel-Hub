import { DESTINATIONS, PUBLIC_PACKAGES } from "@/data/travel";

/**
 * Package and destination detail pages are pre-rendered at build time for the
 * seeded content. Anything created later in the admin panel is opened through
 * the static `/packages/view` and `/destinations/view` routes, which read the
 * slug from the query string.
 */
export function packageHref(slug: string): string {
  const isSeeded = PUBLIC_PACKAGES.some((pkg) => pkg.slug === slug);
  return isSeeded
    ? `/packages/${slug}`
    : `/packages/view/?slug=${encodeURIComponent(slug)}`;
}

export function destinationHref(slug: string): string {
  const isSeeded = DESTINATIONS.some((dest) => dest.slug === slug);
  return isSeeded
    ? `/destinations/${slug}`
    : `/destinations/view/?slug=${encodeURIComponent(slug)}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
