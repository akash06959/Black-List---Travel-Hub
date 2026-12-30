"use client";

import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  where,
} from "firebase/firestore";
import {
  AGENCY_STRENGTHS,
  DESTINATIONS,
  FLEET_VEHICLES,
  PUBLIC_PACKAGES,
  type Destination,
  type ItineraryDay,
  type RegionCategory,
  type TravelPackage,
  type TravelStyle,
  type VehicleOption,
} from "@/data/travel";
import { DEFAULT_HERO_SLIDES } from "@/data/home";
import { getFirestoreDb } from "@/lib/firebase";

export interface PackageDoc extends TravelPackage {
  publicationStatus?: string;
  availabilityStatus?: string;
  deleted?: boolean;
}

export interface DestinationDoc extends Destination {
  publicationStatus?: string;
  featured?: boolean;
  deleted?: boolean;
}

export interface VehicleRecord extends VehicleOption {
  description?: string;
  features?: string[];
  registrationNumber?: string;
  vehicleStatus?: string;
  driverName?: string;
  driverContact?: string;
  internalNotes?: string;
  deleted?: boolean;
}

export interface SiteImageMap {
  [key: string]: { url: string; alt?: string };
}

export interface QuoteItem {
  id: string;
  quote: string;
  author: string;
  order: number;
}

export const DEFAULT_QUOTES: QuoteItem[] = [
  {
    id: "default-tagline",
    quote: "Your travel is our responsibility. Do travel, make memories.",
    author: "Thekkady Road · Kumily · Kerala",
    order: 1,
  },
];

export interface HeroSlideContent {
  id: string;
  label: string;
  heading: string;
  description: string;
  /** Short travel-note line displayed in the hero's editorial quote card. */
  quote?: string;
  image: string;
  imageAlt: string;
  imageKey?: string;
  order: number;
}

export interface StrengthContent {
  id: string;
  title: string;
  description: string;
  order: number;
}

export type SiteTextMap = Record<string, string>;

export function seedHeroSlides(): HeroSlideContent[] {
  return DEFAULT_HERO_SLIDES.map((slide) => ({ ...slide }));
}

export function seedStrengths(): StrengthContent[] {
  return AGENCY_STRENGTHS.map((item, index) => ({
    id: `default-strength-${index + 1}`,
    title: item.title,
    description: item.description,
    order: index + 1,
  }));
}

const TRAVEL_STYLE_VALUES: TravelStyle[] = [
  "Family trips",
  "Honeymoon",
  "Adventure",
  "Group tours",
  "Weekend getaways",
];

const HIDDEN_PUBLICATION_STATUSES = new Set([
  "draft",
  "archived",
  "unpublished",
  "hidden",
]);

function readString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function readNumber(value: unknown, fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function readBoolean(value: unknown, fallback = false): boolean {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return fallback;
}

function readStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

function readGallery(value: unknown): { src: string; alt: string }[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === "string") return { src: item.trim(), alt: "" };
      if (item && typeof item === "object") {
        const record = item as Record<string, unknown>;
        return {
          src: readString(record.src ?? record.url),
          alt: readString(record.alt),
        };
      }
      return { src: "", alt: "" };
    })
    .filter((image) => image.src.length > 0);
}

function readItinerary(value: unknown): ItineraryDay[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item, index) => {
      if (!item || typeof item !== "object") return null;
      const record = item as Record<string, unknown>;
      return {
        day: readNumber(record.day, index + 1),
        title: readString(record.title),
        description: readString(record.description),
      };
    })
    .filter((day): day is ItineraryDay => day !== null);
}

function readTravelStyle(value: unknown): TravelStyle {
  return TRAVEL_STYLE_VALUES.includes(value as TravelStyle)
    ? (value as TravelStyle)
    : "Family trips";
}

function readRegion(value: unknown): RegionCategory {
  return value === "International" ? "International" : "India";
}

export function mapPackage(id: string, data: Record<string, unknown>): PackageDoc {
  const durationDays = readNumber(data.durationDays, 0);
  return {
    slug: id,
    name: readString(data.name, "Untitled package"),
    destinationSlug: readString(data.destinationSlug),
    destinationName: readString(data.destinationName, "Kerala"),
    places: readString(data.places),
    duration: readString(data.duration, "Custom duration"),
    durationDays,
    startingPrice: readNumber(data.startingPrice),
    priceDisplay: readString(data.priceDisplay, "Price on request"),
    priceCondition: readString(data.priceCondition, "Final pricing confirmed by our team."),
    travelStyle: readTravelStyle(data.travelStyle),
    featured: readBoolean(data.featured),
    coverImage: readString(data.coverImage, "/images/destinations/kerala-hero.jpg"),
    coverImageAlt: readString(data.coverImageAlt, "Kerala travel package"),
    gallery: readGallery(data.gallery),
    overview: readString(data.overview ?? data.summary),
    suitableFor: readString(data.suitableFor),
    itinerary: readItinerary(data.itinerary),
    inclusions: readStringArray(data.inclusions),
    exclusions: readStringArray(data.exclusions),
    importantInfo: readStringArray(data.importantInfo),
    publicationStatus: readString(data.publicationStatus, "Published"),
    availabilityStatus: readString(data.availabilityStatus, "Available"),
    deleted: data.deleted === true,
  };
}

export function mapDestination(
  id: string,
  data: Record<string, unknown>
): DestinationDoc {
  const seed = DESTINATIONS.find((destination) => destination.slug === id);
  return {
    slug: id,
    name: readString(data.name, "Untitled destination"),
    region: readRegion(data.region),
    tagline: readString(data.tagline),
    description: readString(data.description ?? data.shortDescription ?? data.detailedDescription),
    bestTimeToVisit: readString(data.bestTimeToVisit, "Contact us for seasonal guidance."),
    image: readString(data.image ?? data.coverImage, "/images/destinations/kerala-hero.jpg"),
    imageAlt: readString(data.imageAlt, "Travel destination"),
    gallery: Array.isArray(data.gallery)
      ? readGallery(data.gallery)
      : seed?.gallery ?? [],
    highlights: readStringArray(data.highlights),
    publicationStatus: readString(data.publicationStatus, "Published"),
    featured: readBoolean(data.featured),
    deleted: data.deleted === true,
  };
}

export function mapVehicle(id: string, data: Record<string, unknown>): VehicleRecord {
  return {
    id,
    name: readString(data.name, "Vehicle"),
    modelName: readString(data.modelName, ""),
    capacity: readString(data.capacity, data.seatingCapacity ? `${data.seatingCapacity} seats` : ""),
    exteriorColor: readString(data.exteriorColor),
    colorSwatch: readString(data.colorSwatch, "#F3F2EE"),
    climate: readString(data.climate),
    seating: readString(data.seating),
    luggage: readString(data.luggage),
    bestFor: readString(data.bestFor),
    image: readString(data.image ?? data.coverImage, "/images/vehicles/traveller.jpg"),
    imageAlt: readString(data.imageAlt, "Travel vehicle"),
    description: readString(data.description),
    features: readStringArray(data.features),
    registrationNumber: readString(data.registrationNumber),
    vehicleStatus: readString(data.vehicleStatus, "Available"),
    driverName: readString(data.driverName),
    driverContact: readString(data.driverContact),
    internalNotes: readString(data.internalNotes),
    deleted: data.deleted === true,
  };
}

function isPublished(status: string | undefined): boolean {
  if (!status) return true;
  return !HIDDEN_PUBLICATION_STATUSES.has(status.trim().toLowerCase());
}

export function seedPackages(): PackageDoc[] {
  return PUBLIC_PACKAGES.map((pkg) => ({
    ...pkg,
    publicationStatus: "Published",
    availabilityStatus: "Available",
  }));
}

export function seedDestinations(): DestinationDoc[] {
  return DESTINATIONS.map((destination) => ({
    ...destination,
    publicationStatus: "Published",
    featured: destination.slug === "kerala",
  }));
}

export function seedVehicles(): VehicleRecord[] {
  return FLEET_VEHICLES.map((vehicle) => ({ ...vehicle }));
}

/**
 * Reads every package document and merges it over the seeded catalogue. A
 * document with `deleted: true` acts as a tombstone and hides the seed record.
 */
export async function loadAllPackages(): Promise<PackageDoc[]> {
  const merged = new Map<string, PackageDoc>();
  for (const pkg of seedPackages()) merged.set(pkg.slug, pkg);

  const db = getFirestoreDb();
  if (!db) return [...merged.values()];

  const snapshot = await getDocs(collection(db, "packages"));
  for (const record of snapshot.docs) {
    const data = record.data();
    if (data.deleted === true) {
      merged.delete(record.id);
      continue;
    }
    merged.set(record.id, mapPackage(record.id, data));
  }
  return [...merged.values()];
}

export async function loadAllDestinations(): Promise<DestinationDoc[]> {
  const merged = new Map<string, DestinationDoc>();
  for (const destination of seedDestinations()) merged.set(destination.slug, destination);

  const db = getFirestoreDb();
  if (!db) return [...merged.values()];

  const snapshot = await getDocs(collection(db, "destinations"));
  for (const record of snapshot.docs) {
    const data = record.data();
    if (data.deleted === true) {
      merged.delete(record.id);
      continue;
    }
    merged.set(record.id, mapDestination(record.id, data));
  }
  return [...merged.values()];
}

export async function loadAllVehicles(): Promise<VehicleRecord[]> {
  const merged = new Map<string, VehicleRecord>();
  for (const vehicle of seedVehicles()) merged.set(vehicle.id, vehicle);

  const db = getFirestoreDb();
  if (!db) return [...merged.values()];

  const snapshot = await getDocs(collection(db, "vehicles"));
  for (const record of snapshot.docs) {
    const data = record.data();
    if (data.deleted === true) {
      merged.delete(record.id);
      continue;
    }
    merged.set(record.id, mapVehicle(record.id, data));
  }
  return [...merged.values()];
}

export async function loadSiteImages(): Promise<SiteImageMap> {
  const db = getFirestoreDb();
  if (!db) return {};

  const snapshot = await getDocs(collection(db, "siteImages"));
  const images: SiteImageMap = {};
  for (const record of snapshot.docs) {
    const data = record.data();
    const url = readString(data.url ?? data.imageUrl);
    if (!url) continue;
    images[record.id] = { url, alt: readString(data.alt) };
  }
  return images;
}

export async function loadPublicQuotes(): Promise<QuoteItem[]> {
  const db = getFirestoreDb();
  if (!db) return DEFAULT_QUOTES;

  const snapshot = await getDocs(collection(db, "quotes"));
  const quotes: QuoteItem[] = [];
  for (const record of snapshot.docs) {
    const data = record.data();
    if (data.deleted === true) continue;
    if (!isPublished(readString(data.status, "Published"))) continue;
    const quote = readString(data.quote ?? data.text).trim();
    if (!quote) continue;
    quotes.push({
      id: record.id,
      quote,
      author: readString(data.author ?? data.attribution).trim(),
      order: readNumber(data.order, 0),
    });
  }
  if (quotes.length === 0) return DEFAULT_QUOTES;
  return quotes.sort((a, b) => a.order - b.order);
}

export async function loadHeroSlides(): Promise<HeroSlideContent[]> {
  const db = getFirestoreDb();
  if (!db) return seedHeroSlides();

  const snapshot = await getDocs(collection(db, "heroSlides"));
  const slides: HeroSlideContent[] = [];
  for (const record of snapshot.docs) {
    const data = record.data();
    if (data.deleted === true) continue;
    if (!isPublished(readString(data.status, "Published"))) continue;
    const heading = readString(data.heading).trim();
    if (!heading) continue;
    slides.push({
      id: record.id,
      label: readString(data.label).trim(),
      heading,
      description: readString(data.description).trim(),
      quote: readString(data.quote).trim() || undefined,
      image: readString(data.image, "/images/hero/hero-kashmir.jpg"),
      imageAlt: readString(data.imageAlt, heading),
      imageKey: readString(data.imageKey).trim() || undefined,
      order: readNumber(data.order, 0),
    });
  }
  if (slides.length === 0) return seedHeroSlides();
  return slides.sort((a, b) => a.order - b.order);
}

export async function loadStrengths(): Promise<StrengthContent[]> {
  const db = getFirestoreDb();
  if (!db) return seedStrengths();

  const snapshot = await getDocs(collection(db, "strengths"));
  const strengths: StrengthContent[] = [];
  for (const record of snapshot.docs) {
    const data = record.data();
    if (data.deleted === true) continue;
    if (!isPublished(readString(data.status, "Published"))) continue;
    const title = readString(data.title).trim();
    if (!title) continue;
    strengths.push({
      id: record.id,
      title,
      description: readString(data.description).trim(),
      order: readNumber(data.order, 0),
    });
  }
  if (strengths.length === 0) return seedStrengths();
  return strengths.sort((a, b) => a.order - b.order);
}

export async function loadSiteTexts(): Promise<SiteTextMap> {
  const db = getFirestoreDb();
  if (!db) return {};

  const snapshot = await getDocs(collection(db, "siteTexts"));
  const texts: SiteTextMap = {};
  for (const record of snapshot.docs) {
    const data = record.data();
    const value = readString(data.value);
    if (value.trim()) texts[record.id] = value;
  }
  return texts;
}

export interface PublicContent {
  packages: PackageDoc[];
  destinations: DestinationDoc[];
  vehicles: VehicleRecord[];
  images: SiteImageMap;
  quotes: QuoteItem[];
  heroSlides: HeroSlideContent[];
  strengths: StrengthContent[];
  texts: SiteTextMap;
}

export async function loadPublicContent(): Promise<PublicContent> {
  const [packages, destinations, vehicles, images, quotes, heroSlides, strengths, texts] =
    await Promise.allSettled([
      loadAllPackages(),
      loadAllDestinations(),
      loadAllVehicles(),
      loadSiteImages(),
      loadPublicQuotes(),
      loadHeroSlides(),
      loadStrengths(),
      loadSiteTexts(),
    ]);

  return {
    packages:
      packages.status === "fulfilled"
        ? packages.value.filter((pkg) => isPublished(pkg.publicationStatus))
        : seedPackages(),
    destinations:
      destinations.status === "fulfilled"
        ? destinations.value.filter((destination) => isPublished(destination.publicationStatus))
        : seedDestinations(),
    vehicles: vehicles.status === "fulfilled" ? vehicles.value : seedVehicles(),
    images: images.status === "fulfilled" ? images.value : {},
    quotes: quotes.status === "fulfilled" ? quotes.value : DEFAULT_QUOTES,
    heroSlides:
      heroSlides.status === "fulfilled" ? heroSlides.value : seedHeroSlides(),
    strengths:
      strengths.status === "fulfilled" ? strengths.value : seedStrengths(),
    texts: texts.status === "fulfilled" ? texts.value : {},
  };
}

export interface EnquiryLookup {
  id: string;
  [key: string]: unknown;
}

/** Public lookup by the enquiry number, which is stored as the document ID. */
export async function getEnquiryForTracking(
  reference: string
): Promise<EnquiryLookup | null> {
  const typed = reference.trim().toUpperCase();
  if (!typed) return null;

  const db = getFirestoreDb();
  if (!db) return null;

  const direct = await getDoc(doc(db, "enquiries", typed));
  if (direct.exists()) return { id: direct.id, ...direct.data() };

  return null;
}

export async function findEnquiryByReference(
  reference: string
): Promise<EnquiryLookup | null> {
  const typed = reference.trim();
  if (!typed) return null;

  const db = getFirestoreDb();
  if (!db) return null;

  const candidates = Array.from(new Set([typed, typed.toUpperCase()]));

  for (const cleaned of candidates) {
    if (!cleaned.includes("/")) {
      const direct = await getDoc(doc(db, "enquiries", cleaned));
      if (direct.exists()) return { id: direct.id, ...direct.data() };
    }

    const snapshot = await getDocs(
      query(
        collection(db, "enquiries"),
        where("referenceCode", "==", cleaned),
        limit(1)
      )
    );
    if (!snapshot.empty) {
      const record = snapshot.docs[0];
      return { id: record.id, ...record.data() };
    }
  }

  return null;
}

const REFERENCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCode(length: number): string {
  let code = "";
  for (let index = 0; index < length; index += 1) {
    code += REFERENCE_ALPHABET[Math.floor(Math.random() * REFERENCE_ALPHABET.length)];
  }
  return code;
}

export function generateEnquiryReference(): string {
  return `ENQ-${randomCode(6)}`;
}

export function generateBookingReference(): string {
  const year = new Date().getFullYear();
  return `BLT-${year}-${randomCode(4)}`;
}
