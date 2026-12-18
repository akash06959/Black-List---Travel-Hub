"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import { useSiteContent } from "./SiteContentProvider";

export interface HeroSlide {
  id: string;
  label: string;
  heading: string;
  headingFontClass?: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Optional key in the admin-managed siteImages collection. */
  imageKey?: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
}

const AUTOPLAY_INTERVAL_MS = 6500;

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const { images } = useSiteContent();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const resolvedSlides = slides.map((slide) => {
    if (!slide.imageKey) return slide;
    const override = images[slide.imageKey];
    if (!override) return slide;
    return { ...slide, image: override.url, imageAlt: override.alt || slide.imageAlt };
  });

  const total = resolvedSlides.length;

  const handleManualNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleManualPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    function handleVisibilityChange() {
      setIsTabVisible(!document.hidden);
    }

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (total <= 1 || isHovered || !isTabVisible) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isHovered, isTabVisible, total]);

  function handleKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowRight") {
      handleManualNext();
    } else if (e.key === "ArrowLeft") {
      handleManualPrev();
    }
  }

  const current = resolvedSlides[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured travel destinations"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[var(--color-hero-bg)]"
    >
      {/* Background destination photographs */}
      {resolvedSlides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-[opacity,transform] duration-[1400ms] ease-out ${
              isActive
                ? "scale-[1.035] opacity-100"
                : "pointer-events-none scale-100 opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              loading={index === 0 ? "eager" : "lazy"}
              className="h-full w-full object-cover object-center"
              fill
              sizes="100vw"
              preload={index === 0}
              fetchPriority={index === 0 ? "high" : undefined}
            />
          </div>
        );
      })}

      {/* Cinematic overlays for depth and legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30"
      />

      {/* Editorial content, anchored low-left */}
      <div className="relative z-10 mx-auto flex h-full max-w-[var(--content-width)] flex-col justify-end px-5 pb-32 pt-28 sm:px-6 md:pb-40 lg:px-8">
        <div key={current.id} className="max-w-4xl text-white">
          <div className="rise flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-[var(--color-accent-soft)]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/90 sm:text-[11px]">
              {current.label}
            </p>
          </div>

          <h1
            className={`rise rise-1 mt-6 text-[46px] font-normal leading-[1.02] tracking-[-0.02em] text-white sm:text-[68px] lg:text-[92px] ${
              current.headingFontClass ?? ""
            }`.trim()}
          >
            {current.heading}
          </h1>

          <p className="rise rise-2 mt-6 max-w-xl text-[15px] leading-[1.75] text-white/85 sm:text-[17px] lg:text-[18px]">
            {current.description}
          </p>

          <div className="rise rise-3 mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/packages"
              className="inline-flex min-h-[50px] w-full items-center justify-center border border-white bg-white px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] transition-colors duration-300 hover:border-[var(--color-accent-soft)] hover:bg-[var(--color-accent-soft)] sm:w-auto"
            >
              Explore packages
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[50px] w-full items-center justify-center border border-white/45 px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </div>

      {/* Slide navigation — hairline tabs, editorial numbering */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-[var(--content-width)] items-end gap-8 px-5 pb-7 sm:px-6 md:pb-9 lg:px-8">
          <div className="hidden shrink-0 items-baseline gap-2 font-[family-name:var(--font-serif)] text-white sm:flex">
            <span className="text-[30px] leading-none">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="text-[13px] text-white/55">/ {String(total).padStart(2, "0")}</span>
          </div>

          <div className="flex flex-1 gap-3 sm:gap-5">
            {resolvedSlides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to slide ${index + 1}: ${slide.heading}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex-1 text-left"
                >
                  <span className="relative block h-px w-full overflow-hidden bg-white/25">
                    <span
                      className={`absolute inset-0 origin-left bg-[var(--color-accent-soft)] transition-transform duration-500 ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                      }`}
                    />
                  </span>
                  <span
                    className={`mt-3 hidden text-[9px] uppercase tracking-[0.2em] transition-colors md:block ${
                      isActive ? "text-white" : "text-white/45 group-hover:text-white/75"
                    }`}
                  >
                    {slide.label.split(" · ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
