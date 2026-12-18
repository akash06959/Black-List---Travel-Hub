"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PackageDetailView } from "@/components/PackageDetailView";

function PackageViewFromQuery() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug")?.trim() ?? "";

  if (!slug) {
    return (
      <div className="grid min-h-screen place-items-center px-5 text-center">
        <p className="text-sm text-[var(--color-muted)]">
          No package was specified. Return to the packages page to choose a trip.
        </p>
      </div>
    );
  }

  return <PackageDetailView slug={slug} />;
}

export default function PackageViewPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center px-5">
          <p className="text-sm text-[var(--color-muted)]">Loading package details...</p>
        </div>
      }
    >
      <PackageViewFromQuery />
    </Suspense>
  );
}
