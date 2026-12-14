"use client";

import { useState } from "react";
import type { ItineraryDay } from "@/data/travel";

interface ItineraryListProps {
  days: ItineraryDay[];
}

export function ItineraryList({ days }: ItineraryListProps) {
  const [expandedDay, setExpandedDay] = useState<number | null>(days[0]?.day ?? null);

  return (
    <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      {days.map((item) => {
        const isOpen = expandedDay === item.day;
        return (
          <div key={item.day} className="px-5 py-4">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setExpandedDay(isOpen ? null : item.day)}
              className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
            >
              <div className="flex items-baseline gap-3">
                <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]">
                  Day {item.day}
                </span>
                <span className="font-[family-name:var(--font-serif)] text-lg text-[var(--color-text)]">
                  {item.title}
                </span>
              </div>
              <span className="shrink-0 text-sm font-medium text-[var(--color-muted)]">
                {isOpen ? "Hide" : "Show"}
              </span>
            </button>
            {isOpen && (
              <p className="mt-2 pb-1 text-[15px] leading-relaxed text-[var(--color-muted)]">
                {item.description}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
