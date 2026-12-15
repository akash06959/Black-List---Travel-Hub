"use client";

import { useState } from "react";
import type { ItineraryDay } from "@/data/travel";

interface ItineraryListProps {
  days: ItineraryDay[];
}

export function ItineraryList({ days }: ItineraryListProps) {
  const [expandedDay, setExpandedDay] = useState<number | null>(days[0]?.day ?? null);

  return (
    <div className="divide-y divide-[var(--color-border)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      {days.map((item) => {
        const isOpen = expandedDay === item.day;
        return (
          <div key={item.day} className="px-6 py-5 md:px-7">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setExpandedDay(isOpen ? null : item.day)}
              className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
            >
              <div className="flex items-baseline gap-3">
                <span className="shrink-0 font-[family-name:var(--font-serif)] text-[13px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Day {item.day}
                </span>
                <span className="font-[family-name:var(--font-serif)] text-lg text-[var(--color-text)]">
                  {item.title}
                </span>
              </div>
              <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)]">
                {isOpen ? "Hide" : "Show"}
              </span>
            </button>
            {isOpen && (
              <p className="mt-2 pb-1 text-[15px] leading-[1.75] text-[var(--color-muted)]">
                {item.description}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
