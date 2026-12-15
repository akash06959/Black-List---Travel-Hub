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
      <div className="flex flex-wrap gap-3" role="group" aria-label="Filter destinations by region">
        {REGIONS.map((item) => {
          const active = region === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setRegion(item)}
              className={`min-h-[42px] rounded-[var(--radius-control)] border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                active
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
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
        <div
          className={`mt-14 grid gap-8 sm:grid-cols-2 lg:gap-10 ${
            filtered.length >= 4
              ? "xl:grid-cols-4"
              : filtered.length === 3
                ? "lg:grid-cols-3"
                : "mx-auto max-w-4xl"
          }`.trim()}
        >
          {filtered.map((destination) => (
            <DestinationCard key={destination.slug} destination={destination} />
          ))}
        </div>
      )}
    </div>
  );
}
