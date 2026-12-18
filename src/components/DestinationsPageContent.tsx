"use client";

import { DestinationsBrowser } from "@/components/DestinationsBrowser";
import { useSiteContent } from "@/components/SiteContentProvider";

export function DestinationsPageContent() {
  const { destinations } = useSiteContent();
  return <DestinationsBrowser destinations={destinations} />;
}
