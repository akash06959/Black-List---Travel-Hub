"use client";

import { DESTINATIONS } from "@/data/travel";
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
    help: "Unique identifier used in the destination URL. It cannot be changed after saving.",
  },
  { name: "name", label: "Destination name", required: true, wide: true },
  { name: "region", label: "Region", type: "select", options: ["India", "International"] },
  { name: "tagline", label: "Tagline", wide: true },
  { name: "description", label: "Description", type: "textarea", wide: true },
  { name: "bestTimeToVisit", label: "Best time to visit", wide: true },
  {
    name: "image",
    label: "Main image (destination card and first carousel slide)",
    type: "image",
    wide: true,
    help: "Upload a photo directly from your device.",
  },
  { name: "imageAlt", label: "Main image description (alt text)", wide: true },
  {
    name: "gallery",
    label: "Carousel photos",
    type: "gallery",
    wide: true,
    help: "Every extra photo in the destination page carousel. Upload from your device, edit the description shown as the caption, or remove photos you no longer want.",
  },
  {
    name: "highlights",
    label: "Highlights",
    type: "lines",
    wide: true,
    help: "One highlight per line.",
  },
  {
    name: "publicationStatus",
    label: "Publication",
    type: "select",
    options: ["Published", "Draft", "Archived"],
  },
  { name: "featured", label: "Featured", type: "boolean" },
];

const SEED_RECORDS = DESTINATIONS.map((destination) => ({
  ...destination,
  id: destination.slug,
  publicationStatus: "Published",
  featured: destination.slug === "kerala",
}));

export function AdminDestinationsSection({ liveMode }: { liveMode: boolean }) {
  return (
    <AdminEntitySection
      collectionName="destinations"
      title="Destinations"
      description="Edit the destination pages, their main photos and the highlights shown on the public website."
      primaryLabel="Destination"
      idField="slug"
      fields={FIELDS}
      seedRecords={SEED_RECORDS}
      listColumns={["name", "region", "tagline", "publicationStatus"]}
      liveMode={liveMode}
    />
  );
}
