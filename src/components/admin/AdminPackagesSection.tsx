"use client";

import { useEffect, useMemo, useState } from "react";
import { DESTINATIONS, PUBLIC_PACKAGES, TRAVEL_STYLES } from "@/data/travel";
import {
  AdminEntitySection,
  type AdminEntityField,
} from "@/components/admin/AdminEntitySection";
import {
  loadCollectionRecords,
  type AdminCollectionRecord,
} from "@/lib/adminCollections";
import { slugify } from "@/lib/links";

interface DestinationOption {
  name: string;
  slug: string;
}

function buildDestinationOptions(records: AdminCollectionRecord[]): DestinationOption[] {
  const merged = new Map<string, DestinationOption>();
  for (const destination of DESTINATIONS) {
    merged.set(destination.slug, {
      name: destination.name,
      slug: destination.slug,
    });
  }
  for (const record of records) {
    const slug =
      typeof record.slug === "string" && record.slug.trim()
        ? record.slug.trim()
        : record.id;
    if (record.deleted === true) {
      merged.delete(slug);
      continue;
    }
    const name =
      typeof record.name === "string" && record.name.trim()
        ? record.name.trim()
        : merged.get(slug)?.name ?? slug;
    merged.set(slug, { name, slug });
  }
  return [...merged.values()];
}

function formatDurationLabel(value: string): string {
  const days = Number.parseInt(value, 10);
  if (!Number.isFinite(days) || days <= 0) return "";
  if (days === 1) return "1 Day";
  const nights = days - 1;
  return `${days} Days / ${nights} Night${nights === 1 ? "" : "s"}`;
}

function formatPriceDisplay(value: string): string {
  const price = Number(value);
  if (!value.trim() || !Number.isFinite(price) || price <= 0) return "";
  return `From ₹${price.toLocaleString("en-IN")}`;
}

function buildFields(destinations: DestinationOption[]): AdminEntityField[] {
  const priceConditionSuggestions = [
    ...new Set(
      PUBLIC_PACKAGES.map((pkg) => pkg.priceCondition).filter(Boolean)
    ),
  ];
  const suitableForSuggestions = [
    ...new Set(PUBLIC_PACKAGES.map((pkg) => pkg.suitableFor).filter(Boolean)),
  ];

  return [
    {
      name: "slug",
      label: "URL slug / document ID",
      required: true,
      wide: true,
      help: "Unique identifier used in the package URL. Use lowercase letters, numbers and dashes. It cannot be changed after saving.",
      autoFill: {
        from: ["name"],
        compute: (values) => slugify(values.name ?? ""),
        onEdit: false,
      },
    },
    { name: "name", label: "Package name", required: true, wide: true },
    {
      name: "destinationName",
      label: "Destination name shown on the card",
      type: "select",
      required: true,
      placeholder: "Select a destination",
      options: destinations.map((destination) => ({
        label: destination.name,
        value: destination.name,
        autofill: { destinationSlug: destination.slug },
      })),
      help: "Populated from the Destinations pages. The destination slug is filled automatically.",
    },
    {
      name: "destinationSlug",
      label: "Destination page slug",
      help: "Filled from the selected destination. You can override it if needed.",
    },
    { name: "places", label: "Places covered", wide: true },
    {
      name: "duration",
      label: "Duration label",
      required: true,
      placeholder: "4 Days / 3 Nights",
      autoFill: {
        from: ["durationDays"],
        compute: (values) => formatDurationLabel(values.durationDays ?? ""),
      },
    },
    { name: "durationDays", label: "Duration in days", type: "number", required: true },
    { name: "startingPrice", label: "Starting price (number)", type: "number" },
    {
      name: "priceDisplay",
      label: "Price shown on site",
      placeholder: "From ₹21,000",
      autoFill: {
        from: ["startingPrice"],
        compute: (values) => formatPriceDisplay(values.startingPrice ?? ""),
      },
    },
    {
      name: "priceCondition",
      label: "Price condition",
      wide: true,
      suggestions: priceConditionSuggestions,
      help: "Pick an existing condition from the list or type a new one.",
    },
    {
      name: "travelStyle",
      label: "Travel style",
      type: "select",
      options: TRAVEL_STYLES.map((style) => style.title),
    },
    { name: "featured", label: "Show in homepage featured grid", type: "boolean" },
    {
      name: "coverImage",
      label: "Cover image",
      type: "image",
      wide: true,
      help: "Upload a cover photo directly from your device.",
    },
    { name: "coverImageAlt", label: "Cover image description (alt text)", wide: true },
    { name: "overview", label: "Trip overview", type: "textarea", wide: true },
    {
      name: "suitableFor",
      label: "Best suited for",
      wide: true,
      suggestions: suitableForSuggestions,
      help: "Pick an existing description from the list or type a new one.",
    },
    {
      name: "gallery",
      label: "Photo gallery",
      type: "gallery",
      wide: true,
      help: "Upload one or more photos from your device and add optional alt text.",
    },
    {
      name: "itinerary",
      label: "Day-by-day itinerary",
      type: "itinerary",
      wide: true,
      help: "One day per line: day number | title | description",
    },
    {
      name: "inclusions",
      label: "Inclusions",
      type: "lines",
      wide: true,
      help: "One inclusion per line.",
    },
    {
      name: "exclusions",
      label: "Exclusions",
      type: "lines",
      wide: true,
      help: "One exclusion per line.",
    },
    {
      name: "importantInfo",
      label: "Important information",
      type: "lines",
      wide: true,
      help: "One note per line.",
    },
    {
      name: "publicationStatus",
      label: "Publication",
      type: "select",
      options: ["Published", "Draft", "Archived"],
    },
    {
      name: "availabilityStatus",
      label: "Availability",
      type: "select",
      options: ["Available", "Limited Availability", "Fully Booked", "Temporarily Unavailable"],
    },
  ];
}

const SEED_RECORDS = PUBLIC_PACKAGES.map((pkg) => ({
  ...pkg,
  id: pkg.slug,
  publicationStatus: "Published",
  availabilityStatus: "Available",
}));

export function AdminPackagesSection({ liveMode }: { liveMode: boolean }) {
  const [destinationRecords, setDestinationRecords] = useState<AdminCollectionRecord[]>([]);

  useEffect(() => {
    if (!liveMode) return;
    let cancelled = false;

    function load() {
      loadCollectionRecords("destinations")
        .then((remote) => {
          if (!cancelled) setDestinationRecords(remote);
        })
        .catch(() => {
          // Keep the built-in destinations if the collection cannot be loaded.
        });
    }

    load();
    window.addEventListener("blt:content-updated", load);
    return () => {
      cancelled = true;
      window.removeEventListener("blt:content-updated", load);
    };
  }, [liveMode]);

  const fields = useMemo(
    () => buildFields(buildDestinationOptions(destinationRecords)),
    [destinationRecords]
  );

  return (
    <AdminEntitySection
      collectionName="packages"
      title="Package catalogue"
      description="Add new packages, change pricing and details, and update package photos. Published packages appear on the website immediately after saving."
      primaryLabel="Package"
      idField="slug"
      fields={fields}
      seedRecords={SEED_RECORDS}
      listColumns={["name", "destinationName", "duration", "priceDisplay", "publicationStatus"]}
      liveMode={liveMode}
    />
  );
}
