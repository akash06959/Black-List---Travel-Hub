"use client";

import { HeroCarousel } from "@/components/HeroCarousel";
import { useSiteContent } from "@/components/SiteContentProvider";

export function HomeHeroSection() {
  const { heroSlides } = useSiteContent();

  return (
    <HeroCarousel
      slides={heroSlides.map((slide) => ({
        id: slide.id,
        label: slide.label,
        heading: slide.heading,
        description: slide.description,
        quote: slide.quote,
        image: slide.image,
        imageAlt: slide.imageAlt,
        imageKey: slide.imageKey,
      }))}
    />
  );
}
