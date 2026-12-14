"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type KeyboardEvent } from "react";

export interface HeroSlide {
  id: string;
  label: string;
  heading: string;
  headingFontClass?: string;
  description: string;
  image: string;
  imageAlt: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
}

const AUTOPLAY_INTERVAL_MS = 6000;

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const total = slides.length;

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const handleManualNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleManualPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleSelectSlide = useCallback(
    (index: number) => {
      goToSlide(index);
    },
    [goToSlide]
  );

  useEffect(() => {
    function handleVisibilityChange() {
      setIsTabVisible(!document.hidden);
    }

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (total <= 1 || isHovered || isPaused || !isTabVisible) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isHovered, isPaused, isTabVisible, total]);

  function handleKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowRight") {
      handleManualNext();
    } else if (e.key === "ArrowLeft") {
      handleManualPrev();
    }
  }

  const current = slides[activeIndex];
  const formattedNumber = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured travel destinations"
      onKeyDown={handleKeyDown}
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-[var(--color-hero-bg)]"
    >
      {/* Background destination photographs */}
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isActive ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              loading={index === 0 ? "eager" : "lazy"}
              className="h-full w-full object-cover object-center"
            />
          </div>
        );
      })}

      {/* Gentle uniform overlay to keep the photograph bright while preserving text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/30"
      />

      {/* Centered editorial content positioned slightly below vertical midpoint */}
      <div className="relative z-10 mx-auto flex h-full max-w-[var(--content-width)] flex-col items-center justify-center px-5 pt-24 pb-20 text-center sm:px-6">
        <div className="max-w-2xl text-white">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/90 sm:text-[13px]">
            {current.label}
          </p>
          <h1
            className={`mt-3 text-[48px] leading-[1.06] text-white sm:text-[64px] lg:text-[80px] ${
              current.headingFontClass ?? ""
            }`.trim()}
          >
            {current.heading}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/95 sm:text-lg lg:text-[20px]">
            {current.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/packages"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-primary)] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              Explore Packages
            </Link>
            <Link
              href="/contact"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="inline-flex min-h-[42px] items-center justify-center rounded-[var(--radius-control)] border border-white/45 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Talk to Us
            </Link>
          </div>
        </div>
      </div>

      {/* Discreet bottom-centered carousel controls */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
        <button
          type="button"
          aria-label="Previous destination"
          onClick={handleManualPrev}
          className="inline-flex h-9 w-9 items-center justify-center text-white/80 transition-colors hover:text-white"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose destination slide">
          {slides.map((slide, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${slide.heading}`}
                onClick={() => handleSelectSlide(index)}
                className="flex min-h-[32px] items-center px-1"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    active ? "w-5 bg-white" : "w-1.5 bg-white/45 hover:bg-white/75"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium tracking-[0.14em] text-white/80">
          {formattedNumber} / {formattedTotal}
        </span>

        <button
          type="button"
          aria-label="Next destination"
          onClick={handleManualNext}
          className="inline-flex h-9 w-9 items-center justify-center text-white/80 transition-colors hover:text-white"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        <button
          type="button"
          aria-label={isPaused ? "Play destination slideshow" : "Pause destination slideshow"}
          aria-pressed={isPaused}
          onClick={() => setIsPaused((prev) => !prev)}
          className="ml-1 inline-flex h-9 w-9 items-center justify-center text-white/80 transition-colors hover:text-white"
        >
          {isPaused ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
              <path d="m7 4 13 8-13 8V4Z" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
              <path d="M6 4h4v16H6V4Zm8 0h4v16h-4V4Z" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
