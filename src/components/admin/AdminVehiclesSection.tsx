"use client";

import { FLEET_VEHICLES } from "@/data/travel";
import {
  AdminEntitySection,
  type AdminEntityField,
} from "@/components/admin/AdminEntitySection";

const FIELDS: AdminEntityField[] = [
  {
    name: "id",
    label: "Vehicle ID / document ID",
    required: true,
    wide: true,
    help: "Short unique identifier, for example traveller or innova. It cannot be changed after saving.",
  },
  { name: "name", label: "Vehicle name", required: true },
  { name: "modelName", label: "Model name" },
  { name: "capacity", label: "Capacity label", placeholder: "17 seats" },
  { name: "exteriorColor", label: "Exterior colour" },
  { name: "colorSwatch", label: "Colour swatch (hex)", placeholder: "#F3F2EE" },
  { name: "climate", label: "Air conditioning" },
  { name: "seating", label: "Seating" },
  { name: "luggage", label: "Luggage" },
  {
    name: "bestFor",
    label: "Best for",
    type: "textarea",
    wide: true,
  },
  {
    name: "image",
    label: "Vehicle image",
    type: "image",
    wide: true,
    help: "Upload a photo of the vehicle directly from your device.",
  },
  { name: "imageAlt", label: "Image description (alt text)", wide: true },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    wide: true,
  },
  {
    name: "features",
    label: "Features",
    type: "lines",
    wide: true,
    help: "One feature per line.",
  },
  { name: "registrationNumber", label: "Registration number" },
  {
    name: "vehicleStatus",
    label: "Vehicle status",
    type: "select",
    options: ["Available", "Assigned", "On Trip", "Maintenance"],
  },
  { name: "driverName", label: "Driver name" },
  { name: "driverContact", label: "Driver contact" },
  {
    name: "internalNotes",
    label: "Internal notes",
    type: "textarea",
    wide: true,
    help: "Only visible in the admin panel.",
  },
];

const SEED_RECORDS = FLEET_VEHICLES.map((vehicle) => ({
  ...vehicle,
  vehicleStatus: "Available",
}));

export function AdminVehiclesSection({ liveMode }: { liveMode: boolean }) {
  return (
    <AdminEntitySection
      collectionName="vehicles"
      title="Fleet & vehicles"
      description="Change vehicle details and photos shown on the website, and keep internal registration and driver information up to date."
      primaryLabel="Vehicle"
      idField="id"
      fields={FIELDS}
      seedRecords={SEED_RECORDS}
      listColumns={["name", "modelName", "capacity", "vehicleStatus"]}
      liveMode={liveMode}
    />
  );
}
