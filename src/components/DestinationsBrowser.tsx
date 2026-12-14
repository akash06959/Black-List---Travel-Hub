"use client";

import { useState } from "react";
import type { Destination, RegionCategory } from "@/data/travel";
import { DestinationCard } from "./DestinationCard";
import { EmptyState } from "./FeedbackStates";

interface DestinationsBrowserProps {
  destinations: Destination[];
}

const REGIONS: ("All" | RegionCategory)[] = ["All", "India"];

export function DestinationsBrowser({ destinations }: DestinationsBrowserProps) {
  const [region, setRegion] = useState<"All" | RegionCategory>("All");

  const filtered =
    region === "All"
      ? destinations
      : destinations.filter((dest) => dest.region === region);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter destinations by region">
        {REGIONS.map((item) => {
          const active = region === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setRegion(item)}
              className={`min-h-[44px] rounded-[var(--radius-control)] border px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="No destinations in this region yet"
            description="Try viewing all destinations or message us on WhatsApp for custom trip requests."
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((destination) => (
            <DestinationCard key={destination.slug} destination={destination} />
          ))}
        </div>
      )}
    </div>
  );
}
