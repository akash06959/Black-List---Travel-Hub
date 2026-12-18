"use client";

import { PackagesBrowser } from "@/components/PackagesBrowser";
import { useSiteContent } from "@/components/SiteContentProvider";
import { TRAVEL_STYLES } from "@/data/travel";

export function PackagesPageContent() {
  const { packages, destinations } = useSiteContent();

  return (
    <PackagesBrowser
      packages={packages}
      destinations={destinations}
      travelStyles={TRAVEL_STYLES.map((style) => style.title)}
    />
  );
}
