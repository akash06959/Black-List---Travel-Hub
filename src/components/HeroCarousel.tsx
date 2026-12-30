"use client";

import Link from "next/link";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { useSiteContent } from "./SiteContentProvider";

export interface HeroSlide {
  id: string;
  label: string;
  heading: string;
  headingFontClass?: string;
  description: string;
  quote?: string;
  image: string;
  imageAlt: string;
  /** Optional key in the admin-managed siteImages collection. */
  imageKey?: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
}

const AUTOPLAY_INTERVAL_MS = 7500;
const DEFAULT_ACCENT = "#f6e7c9";

/** Signature colour per default slide — ties the UI accents to each photo's palette. */
const SLIDE_ACCENTS: Record<string, string> = {
  kashmir: "#cfe6ff",
  "tamil-nadu": "#ffd27d",
  "kerala-backwaters": "#9af0c9",
  "kerala-lotus": "#ffb8d6",
  rajasthan: "#f8d8a0",
  dubai: "#b3c2ff",
};

/** Small per-slide grading tweaks for photos that need it (e.g. night scenes). */
const SLIDE_IMAGE_GRADE: Record<string, string> = {
  dubai: "brightness-[1.14] saturate-[1.12]",
};

function padNumber(value: number): string {
  return String(value).padStart(2, "0");
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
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
      {direction === "left" ? (
        <path d="M14.5 5.5 8 12l6.5 6.5" />
      ) : (
        <path d="M9.5 5.5 16 12l-6.5 6.5" />
      )}
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
      <rect x="6.5" y="5" width="3.5" height="14" rx="0.5" />
      <rect x="14" y="5" width="3.5" height="14" rx="0.5" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const { images } = useSiteContent();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reducedMotion = useReducedMotion();

  const resolvedSlides = slides.map((slide) => {
    if (!slide.imageKey) return slide;
    const override = images[slide.imageKey];
    if (!override) return slide;
    return { ...slide, image: override.url, imageAlt: override.alt || slide.imageAlt };
  });

  const total = resolvedSlides.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const current = resolvedSlides[safeIndex];
  const accent = (current && SLIDE_ACCENTS[current.id]) || DEFAULT_ACCENT;

  const canAutoplay = total > 1 && !reducedMotion;
  const autoplayEnabled = canAutoplay && !isManuallyPaused;
  const isAutoplayRunning = autoplayEnabled && !isHovered && !isFocusWithin && isTabVisible;
  // Remount the progress fill whenever autoplay restarts so the bar and the
  // JS timer stay in sync after hover, focus, pause or tab switches.
  const progressKey = `${safeIndex}-${isHovered ? "h" : ""}${isFocusWithin ? "f" : ""}${
    isTabVisible ? "" : "t"
  }${isManuallyPaused ? "m" : ""}`;

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return;
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const handleManualNext = useCallback(() => {
    goTo(safeIndex + 1);
  }, [goTo, safeIndex]);

  const handleManualPrev = useCallback(() => {
    goTo(safeIndex - 1);
  }, [goTo, safeIndex]);

  useEffect(() => {
    function handleVisibilityChange() {
      setIsTabVisible(!document.hidden);
    }

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (!autoplayEnabled || isHovered || isFocusWithin || !isTabVisible) return;

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, autoplayEnabled, isFocusWithin, isHovered, isTabVisible, total]);

  function handleKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleManualNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleManualPrev();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(total - 1);
    }
  }

  function handleTouchStart(e: TouchEvent<HTMLElement>) {
    const touch = e.touches[0];
    if (!touch) return;
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(e: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    if (dx < 0) handleManualNext();
    else handleManualPrev();
  }

  if (!current) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured travel destinations"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ "--hero-accent": accent } as CSSProperties}
      className="relative h-[100svh] min-h-[700px] max-h-[1120px] w-full overflow-hidden bg-[var(--color-hero-bg)]"
    >
      {/* Full-bleed destination photography with slow Ken Burns drift */}
      {resolvedSlides.map((slide, index) => {
        const isActive = index === safeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
              isActive ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <div className={`h-full w-full ${isActive ? "hero-kenburns" : ""}`}>
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                loading={index === 0 ? "eager" : "lazy"}
                className={`h-full w-full object-cover object-center ${
                  SLIDE_IMAGE_GRADE[slide.id] ?? "brightness-[1.04] saturate-[1.08]"
                }`}
                fill
                sizes="100vw"
                preload={index === 0}
                fetchPriority={index === 0 ? "high" : undefined}
              />
            </div>
          </div>
        );
      })}

      {/* Light grading: keep the photography bright and colourful; darken only behind the copy and nav edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,7,5,0.72)_0%,rgba(8,7,5,0.5)_28%,rgba(8,7,5,0.14)_50%,rgba(8,7,5,0)_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,7,5,0.48)_0%,rgba(8,7,5,0)_18%,rgba(8,7,5,0)_74%,rgba(8,7,5,0.58)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_76%_30%,rgba(255,255,255,0.1),transparent_50%)] mix-blend-soft-light"
      />
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-soft-light" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[var(--content-width)] flex-col px-5 sm:px-6 lg:px-8">
        {/* Editorial content */}
        <div className="flex min-h-0 flex-1 items-center pb-5 pt-24 sm:pt-28 md:pb-8">
          <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="max-w-4xl text-white lg:col-span-7">
              <div key={`${current.id}-label`} className="rise flex items-center gap-3 sm:gap-4">
                <span aria-hidden="true" className="h-px w-8 bg-[var(--hero-accent)] transition-colors duration-700 sm:w-10" />
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--hero-accent)] transition-colors duration-700 [text-shadow:0_1px_2px_rgba(0,0,0,0.45),0_2px_14px_rgba(0,0,0,0.55)] sm:text-[11px]">
                  {current.label}
                </p>
              </div>

              <h1
                key={`${current.id}-heading`}
                className={`rise rise-1 mt-5 max-w-[15ch] text-balance text-[clamp(2.75rem,6.6vw,6.2rem)] font-normal leading-[0.95] tracking-[-0.025em] text-white [text-shadow:0_2px_4px_rgba(0,0,0,0.28),0_6px_30px_rgba(0,0,0,0.42)] sm:mt-6 ${
                  current.headingFontClass ?? ""
                }`.trim()}
              >
                {current.heading}
              </h1>

              <p
                key={`${current.id}-description`}
                className="rise rise-2 mt-5 max-w-xl text-[15px] leading-[1.75] text-white/95 [text-shadow:0_1px_2px_rgba(0,0,0,0.5),0_2px_18px_rgba(0,0,0,0.55)] sm:mt-6 sm:text-[17px] lg:text-[18px]"
              >
                {current.description}
              </p>

              {current.quote && (
                <p
                  key={`${current.id}-quote-mobile`}
                  className="rise rise-2 mt-5 border-l border-[var(--hero-accent)] pl-4 font-serif text-[19px] italic leading-snug text-[#fff4de] [text-shadow:0_1px_2px_rgba(0,0,0,0.5),0_2px_18px_rgba(0,0,0,0.55)] sm:text-[21px] lg:hidden"
                >
                  “{current.quote}”
                </p>
              )}

              <div className="rise rise-3 mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="/packages"
                  className="group inline-flex min-h-[52px] items-center justify-center gap-3 bg-[#f2e8d5] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)] transition-all duration-300 hover:bg-white"
                >
                  Explore journeys
                  <ArrowIcon />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[52px] items-center justify-center border border-white/45 bg-white/[0.06] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/15"
                >
                  Plan my trip
                </Link>
              </div>

              <div className="rise rise-3 mt-7 hidden flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white/80 sm:flex">
                <span>Private itineraries</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--hero-accent)] transition-colors duration-700" />
                <span>Handpicked stays</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--hero-accent)] transition-colors duration-700" />
                <span>On-ground local support</span>
              </div>
            </div>

            {/* Desktop pull-quote card */}
            {current.quote && (
              <aside
                key={`${current.id}-quote`}
                className="hidden lg:col-span-4 lg:col-start-9 lg:block"
              >
                <figure className="rise rise-2 relative overflow-hidden border border-white/25 bg-[rgba(10,14,17,0.42)] p-7 shadow-[0_30px_70px_-36px_rgba(0,0,0,0.7)] backdrop-blur-md xl:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-full w-[2px]"
                    style={{ backgroundImage: "linear-gradient(to bottom, var(--hero-accent), transparent)" }}
                  />
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="font-serif text-[64px] leading-[0.55] text-[var(--hero-accent)] transition-colors duration-700"
                    >
                      “
                    </span>
                    <figcaption className="text-[10px] font-medium uppercase tracking-[0.26em] text-[var(--hero-accent)] transition-colors duration-700">
                      Travel note
                    </figcaption>
                  </div>
                  <blockquote className="mt-4 font-serif text-[26px] font-normal italic leading-[1.25] text-[#fffaf1] xl:text-[30px]">
                    {current.quote}
                  </blockquote>
                  <div className="mt-6 border-t border-white/25 pt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                      Black List Travel Hub
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-white/70">
                      Thoughtfully planned. Privately travelled.
                    </p>
                  </div>
                </figure>
              </aside>
            )}
          </div>
        </div>

        {/* Minimal navigation: counter, progress segments and playback controls */}
        <div className="border-t border-white/20 pb-5 pt-4 md:pb-7 md:pt-5">
          {/* Reserve space on the right for the fixed WhatsApp button. */}
          <div className="flex items-center justify-between gap-4 pr-16 sm:pr-[72px] md:pr-20">
            <div className="flex min-w-0 flex-1 items-center gap-4 sm:gap-6 md:gap-8">
              <div className="hidden shrink-0 items-baseline gap-1.5 font-[family-name:var(--font-serif)] text-white sm:flex">
                <span className="text-[28px] leading-none md:text-[32px]">
                  {padNumber(safeIndex + 1)}
                </span>
                <span className="text-[12px] text-white/60">/ {padNumber(total)}</span>
              </div>

              <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                {resolvedSlides.map((slide, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goTo(index)}
                      aria-label={`Go to slide ${index + 1}: ${slide.heading}`}
                      aria-current={isActive ? "true" : undefined}
                      className="group flex h-8 min-w-0 max-w-[88px] flex-1 items-center"
                    >
                      <span className="relative block h-[2px] w-full overflow-hidden rounded-full bg-white/30 transition-colors group-hover:bg-white/55">
                        {isActive ? (
                          canAutoplay ? (
                            <span
                              key={progressKey}
                              className="hero-progress-fill absolute inset-0 origin-left bg-[var(--hero-accent)]"
                              style={{
                                animationDuration: `${AUTOPLAY_INTERVAL_MS}ms`,
                                animationPlayState: isAutoplayRunning ? "running" : "paused",
                              }}
                            />
                          ) : (
                            <span className="absolute inset-0 bg-[var(--hero-accent)]" />
                          )
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleManualPrev}
                aria-label="Previous slide"
                className="grid h-10 w-10 place-items-center border border-white/40 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[var(--color-primary)] sm:h-11 sm:w-11"
              >
                <ChevronIcon direction="left" />
              </button>
              <button
                type="button"
                onClick={() => setIsManuallyPaused((paused) => !paused)}
                aria-label={isManuallyPaused ? "Play slideshow" : "Pause slideshow"}
                className="grid h-10 w-10 place-items-center border border-white/40 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[var(--color-primary)] sm:h-11 sm:w-11"
              >
                {isManuallyPaused ? <PlayIcon /> : <PauseIcon />}
              </button>
              <button
                type="button"
                onClick={handleManualNext}
                aria-label="Next slide"
                className="grid h-10 w-10 place-items-center border border-white/40 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[var(--color-primary)] sm:h-11 sm:w-11"
              >
                <ChevronIcon direction="right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
