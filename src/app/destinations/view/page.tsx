"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { DestinationDetailView } from "@/components/DestinationDetailView";

function DestinationViewFromQuery() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug")?.trim() ?? "";

  if (!slug) {
    return (
      <div className="grid min-h-screen place-items-center px-5 text-center">
        <p className="text-sm text-[var(--color-muted)]">
          No destination was specified. Return to the destinations page to choose one.
        </p>
      </div>
    );
  }

  return <DestinationDetailView slug={slug} />;
}

export default function DestinationViewPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-screen place-items-center px-5">
          <p className="text-sm text-[var(--color-muted)]">Loading destination...</p>
        </div>
      }
    >
      <DestinationViewFromQuery />
    </Suspense>
  );
}
