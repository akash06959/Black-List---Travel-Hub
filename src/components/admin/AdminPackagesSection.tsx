"use client";

import { PUBLIC_PACKAGES, TRAVEL_STYLES } from "@/data/travel";
import {
  AdminEntitySection,
  type AdminEntityField,
} from "@/components/admin/AdminEntitySection";

const FIELDS: AdminEntityField[] = [
  {
    name: "slug",
    label: "URL slug / document ID",
    required: true,
    wide: true,
    help: "Unique identifier used in the package URL. Use lowercase letters, numbers and dashes. It cannot be changed after saving.",
  },
  { name: "name", label: "Package name", required: true, wide: true },
  { name: "destinationName", label: "Destination name shown on the card", required: true },
  {
    name: "destinationSlug",
    label: "Destination page slug",
    help: "For example kerala, tamil-nadu, rajasthan or a slug you created under Destinations.",
  },
  { name: "places", label: "Places covered", wide: true },
  { name: "duration", label: "Duration label", required: true, placeholder: "4 Days / 3 Nights" },
  { name: "durationDays", label: "Duration in days", type: "number", required: true },
  { name: "startingPrice", label: "Starting price (number)", type: "number" },
  { name: "priceDisplay", label: "Price shown on site", placeholder: "From ₹21,000" },
  { name: "priceCondition", label: "Price condition", wide: true },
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
  { name: "suitableFor", label: "Best suited for", wide: true },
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

const SEED_RECORDS = PUBLIC_PACKAGES.map((pkg) => ({
  ...pkg,
  id: pkg.slug,
  publicationStatus: "Published",
  availabilityStatus: "Available",
}));

export function AdminPackagesSection({ liveMode }: { liveMode: boolean }) {
  return (
    <AdminEntitySection
      collectionName="packages"
      title="Package catalogue"
      description="Add new packages, change pricing and details, and update package photos. Published packages appear on the website immediately after saving."
      primaryLabel="Package"
      idField="slug"
      fields={FIELDS}
      seedRecords={SEED_RECORDS}
      listColumns={["name", "destinationName", "duration", "priceDisplay", "publicationStatus"]}
      liveMode={liveMode}
    />
  );
}
