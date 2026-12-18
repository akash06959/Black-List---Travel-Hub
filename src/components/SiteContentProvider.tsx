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
  loadPublicContent,
  seedDestinations,
  seedPackages,
  seedVehicles,
  type DestinationDoc,
  type PackageDoc,
  type PublicContent,
  type SiteImageMap,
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

export type { DestinationDoc, PackageDoc, SiteImageMap, VehicleRecord };
