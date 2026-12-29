"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_QUOTES,
  loadPublicContent,
  seedDestinations,
  seedHeroSlides,
  seedPackages,
  seedStrengths,
  seedVehicles,
  type DestinationDoc,
  type HeroSlideContent,
  type PackageDoc,
  type PublicContent,
  type QuoteItem,
  type SiteImageMap,
  type SiteTextMap,
  type StrengthContent,
  type VehicleRecord,
} from "@/lib/content";

interface SiteContentContextValue extends PublicContent {
  ready: boolean;
}

const FALLBACK_CONTENT: PublicContent = {
  packages: seedPackages(),
  destinations: seedDestinations(),
  vehicles: seedVehicles(),
  images: {},
  quotes: DEFAULT_QUOTES,
  heroSlides: seedHeroSlides(),
  strengths: seedStrengths(),
  texts: {},
};

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<PublicContent>(FALLBACK_CONTENT);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    function load() {
      loadPublicContent()
        .then((next) => {
          if (!cancelled) setContent(next);
        })
        .catch(() => {
          // Keep the seeded catalogue when Firestore is unreachable.
        })
        .finally(() => {
          if (!cancelled) setReady(true);
        });
    }

    load();

    // Admin editors dispatch this event after saving so the public pages show
    // the new content without a full page reload.
    function handleContentUpdated() {
      load();
    }
    window.addEventListener("blt:content-updated", handleContentUpdated);

    return () => {
      cancelled = true;
      window.removeEventListener("blt:content-updated", handleContentUpdated);
    };
  }, []);

  const value = useMemo<SiteContentContextValue>(
    () => ({ ...content, ready }),
    [content, ready]
  );

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent(): SiteContentContextValue {
  const value = useContext(SiteContentContext);
  if (!value) {
    throw new Error("useSiteContent must be used inside SiteContentProvider.");
  }
  return value;
}

/** Returns an admin-edited site text override, or the provided fallback. */
export function useSiteText(key: string, fallback: string): string {
  const { texts } = useSiteContent();
  const value = texts[key];
  return value && value.trim() ? value : fallback;
}

export type {
  DestinationDoc,
  HeroSlideContent,
  PackageDoc,
  QuoteItem,
  SiteImageMap,
  SiteTextMap,
  StrengthContent,
  VehicleRecord,
};
