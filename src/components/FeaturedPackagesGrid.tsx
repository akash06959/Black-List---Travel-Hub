"use client";

import { PackageGrid } from "@/components/PackageGrid";
import { useSiteContent } from "@/components/SiteContentProvider";

export function FeaturedPackagesGrid() {
  const { packages } = useSiteContent();
  const featured = packages.filter((pkg) => pkg.featured);
  return <PackageGrid packages={featured} />;
}
