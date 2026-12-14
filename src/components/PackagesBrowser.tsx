"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Destination, TravelPackage, TravelStyle } from "@/data/travel";
import { PackageGrid } from "./PackageGrid";
import { EmptyState } from "./FeedbackStates";
import { SecondaryButton } from "./Buttons";

interface PackagesBrowserProps {
  packages: TravelPackage[];
  destinations: Destination[];
  travelStyles: TravelStyle[];
}

export function PackagesBrowser({
  packages,
  destinations,
  travelStyles,
}: PackagesBrowserProps) {
  const searchParams = useSearchParams();
  const initialStyle = searchParams.get("style");
  const initialDest = searchParams.get("destination");

  const [selectedDestination, setSelectedDestination] = useState(() =>
    initialDest && destinations.some((d) => d.slug === initialDest) ? initialDest : "all"
  );
  const [selectedStyle, setSelectedStyle] = useState(() =>
    initialStyle && travelStyles.includes(initialStyle as TravelStyle) ? initialStyle : "all"
  );
  const [selectedDuration, setSelectedDuration] = useState("all");
  const [selectedBudget, setSelectedBudget] = useState("all");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = packages.filter((pkg) => {
    if (selectedDestination !== "all" && pkg.destinationSlug !== selectedDestination) {
      return false;
    }
    if (selectedStyle !== "all" && pkg.travelStyle !== selectedStyle) {
      return false;
    }
    if (selectedDuration === "short" && pkg.durationDays > 4) {
      return false;
    }
    if (selectedDuration === "medium" && (pkg.durationDays < 5 || pkg.durationDays > 7)) {
      return false;
    }
    if (selectedDuration === "long" && pkg.durationDays < 8) {
      return false;
    }
    if (selectedBudget === "under25" && pkg.startingPrice >= 25000) {
      return false;
    }
    if (
      selectedBudget === "25to40" &&
      (pkg.startingPrice < 25000 || pkg.startingPrice > 40000)
    ) {
      return false;
    }
    if (selectedBudget === "above40" && pkg.startingPrice <= 40000) {
      return false;
    }
    return true;
  });

  function resetFilters() {
    setSelectedDestination("all");
    setSelectedStyle("all");
    setSelectedDuration("all");
    setSelectedBudget("all");
  }

  const hasActiveFilters =
    selectedDestination !== "all" ||
    selectedStyle !== "all" ||
    selectedDuration !== "all" ||
    selectedBudget !== "all";

  const filterControls = (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <label htmlFor="filter-destination" className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
          Destination
        </label>
        <select
          id="filter-destination"
          value={selectedDestination}
          onChange={(e) => setSelectedDestination(e.target.value)}
          className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm text-[var(--color-text)]"
        >
          <option value="all">All destinations</option>
          {destinations.map((dest) => (
            <option key={dest.slug} value={dest.slug}>
              {dest.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-style" className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
          Travel type
        </label>
        <select
          id="filter-style"
          value={selectedStyle}
          onChange={(e) => setSelectedStyle(e.target.value)}
          className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm text-[var(--color-text)]"
        >
          <option value="all">All travel styles</option>
          {travelStyles.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-duration" className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
          Duration
        </label>
        <select
          id="filter-duration"
          value={selectedDuration}
          onChange={(e) => setSelectedDuration(e.target.value)}
          className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm text-[var(--color-text)]"
        >
          <option value="all">Any duration</option>
          <option value="short">Up to 4 days</option>
          <option value="medium">5 to 7 days</option>
          <option value="long">8+ days</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-budget" className="block text-xs font-medium uppercase tracking-[0.1em] text-[var(--color-muted)]">
          Starting budget
        </label>
        <select
          id="filter-budget"
          value={selectedBudget}
          onChange={(e) => setSelectedBudget(e.target.value)}
          className="mt-1.5 min-h-[44px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm text-[var(--color-text)]"
        >
          <option value="all">Any budget</option>
          <option value="under25">Under ₹25,000</option>
          <option value="25to40">₹25,000 – ₹40,000</option>
          <option value="above40">Above ₹40,000</option>
        </select>
      </div>
    </div>
  );

  return (
    <div>
      {/* Mobile filter toggle */}
      <div className="mb-4 flex items-center justify-between md:hidden">
        <p className="text-sm text-[var(--color-muted)]">
          Showing {filtered.length} {filtered.length === 1 ? "package" : "packages"}
        </p>
        <SecondaryButton
          type="button"
          className="px-4 py-2 text-sm"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
        >
          {mobileFiltersOpen ? "Hide filters" : "Filter packages"}
        </SecondaryButton>
      </div>

      <div
        className={`${
          mobileFiltersOpen ? "block" : "hidden"
        } mb-8 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:block`}
      >
        {filterControls}
        {hasActiveFilters && (
          <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3">
            <p className="text-xs text-[var(--color-muted)]">
              Showing {filtered.length} matching {filtered.length === 1 ? "package" : "packages"}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-[var(--color-primary)] hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>

      {filtered.length > 0 ? (
        <PackageGrid packages={filtered} />
      ) : (
        <EmptyState
          title="No packages match these filters"
          description="Try widening your destination, duration, or budget selection to see available trips."
          action={
            <SecondaryButton type="button" onClick={resetFilters}>
              Clear filters
            </SecondaryButton>
          }
        />
      )}
    </div>
  );
}
