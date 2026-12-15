import type { TravelPackage } from "@/data/travel";
import { PackageCard } from "./PackageCard";

interface PackageGridProps {
  packages: TravelPackage[];
}

export function PackageGrid({ packages }: PackageGridProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
      {packages.map((pkg) => (
        <PackageCard key={pkg.slug} pkg={pkg} />
      ))}
    </div>
  );
}
