"use client";

import Image from "next/image";
import { useSiteContent } from "./SiteContentProvider";

interface SiteImageProps {
  imageKey: string;
  fallback: string;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
}

/**
 * Renders an image from the admin-managed `siteImages` collection, falling back
 * to the bundled default when no override has been saved.
 */
export function SiteImage({
  imageKey,
  fallback,
  alt,
  className,
  sizes,
  preload = false,
}: SiteImageProps) {
  const { images } = useSiteContent();
  const override = images[imageKey];

  return (
    <Image
      src={override?.url || fallback}
      alt={override?.alt || alt}
      className={className}
      fill
      sizes={sizes}
      preload={preload}
    />
  );
}
