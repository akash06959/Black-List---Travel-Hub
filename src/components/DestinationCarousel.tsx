"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface DestinationSlide {
  src: string;
  alt: string;
  caption?: string;
}

interface DestinationCarouselProps {
  slides: DestinationSlide[];
}

const AUTOPLAY_MS = 4000;
const TRANSITION_MS = 900;
const SNAP_DELAY_MS = TRANSITION_MS + 60;
const SLIDE_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export function DestinationCarousel({ slides }: DestinationCarouselProps) {
  const total = slides.length;
  const loop = total > 1;

  // Positions 0..total-1 are real slides; position `total` is a silent clone
  // of the first slide used to loop forward without rewinding the track.
  const [position, setPosition] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const frameRef = useRef<number | null>(null);

  const currentIndex = position === total ? 0 : position;
  const trackSlides = loop ? [...slides, slides[0]] : slides;

  const cancelFrame = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  useEffect(() => cancelFrame, [cancelFrame]);

  // Disable the transition for one commit so the track can jump silently.
  const snapTo = useCallback(
    (nextPosition: number) => {
      cancelFrame();
      setAnimate(false);
      setPosition(nextPosition);
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = window.requestAnimationFrame(() => {
          frameRef.current = null;
          setAnimate(true);
        });
      });
    },
    [cancelFrame]
  );

  // Jump to the clone of the first slide, then glide back to the last slide.
  const wrapBackToLast = useCallback(() => {
    cancelFrame();
    setAnimate(false);
    setPosition(total);
    frameRef.current = window.requestAnimationFrame(() => {
      setAnimate(true);
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        setPosition(total - 1);
      });
    });
  }, [cancelFrame, total]);

  const goTo = useCallback(
    (index: number) => {
      if (!loop || index === currentIndex) return;
      cancelFrame();
      setAnimate(true);
      // Reaching the first slide from any other slide glides forward to the clone.
      setPosition(index === 0 ? total : index);
    },
    [cancelFrame, currentIndex, loop, total]
  );

  const goNext = useCallback(() => {
    if (!loop) return;
    if (position === total) {
      snapTo(0);
      return;
    }
    cancelFrame();
    setAnimate(true);
    setPosition(position + 1);
  }, [cancelFrame, loop, position, snapTo, total]);

  const goPrev = useCallback(() => {
    if (!loop) return;
    if (position === 0) {
      wrapBackToLast();
      return;
    }
    cancelFrame();
    setAnimate(true);
    setPosition(position - 1);
  }, [cancelFrame, loop, position, wrapBackToLast]);

  useEffect(() => {
    function handleVisibilityChange() {
      setIsTabVisible(!document.hidden);
    }

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Once the forward-loop clone finishes gliding in, snap silently to slide 0.
  useEffect(() => {
    if (!loop || position !== total) return;
    const timer = window.setTimeout(() => snapTo(0), SNAP_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [loop, position, snapTo, total]);

  useEffect(() => {
    if (!loop || !isTabVisible) return;
    const timer = window.setTimeout(goNext, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [goNext, isTabVisible, loop, position]);

  if (total === 0) return null;

  const trackStyle = {
    transform: `translateX(-${position * 100}%)`,
    transitionProperty: animate ? "transform" : "none",
    transitionDuration: animate ? `${TRANSITION_MS}ms` : "0ms",
    transitionTimingFunction: SLIDE_EASING,
  };

  return (
    <div
      className="group relative aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-soft-accent)] shadow-[var(--shadow-image)]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goNext();
        else if (e.key === "ArrowLeft") goPrev();
      }}
      aria-roledescription="carousel"
      aria-label="Destination photo gallery"
    >
      {/* Sliding image track */}
      <div
        className="flex h-full w-full ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none"
        style={trackStyle}
      >
        {trackSlides.map((slide, index) => {
          const isActive = index === position;
          return (
            <div
              key={`${slide.src}-${index}`}
              aria-hidden={!isActive}
              className="relative h-full w-full shrink-0 grow-0 basis-full"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                className="h-full w-full object-cover"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                preload={index === 0}
              />
            </div>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
      />

      {loop && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-white/40 bg-black/30 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-[var(--color-primary)] sm:left-4"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center border border-white/40 bg-black/30 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-[var(--color-primary)] sm:right-4"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </>
      )}

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 sm:p-5">
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div
            className="flex ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none"
            style={trackStyle}
          >
            {trackSlides.map((slide, index) => (
              <p
                key={`${slide.src}-caption-${index}`}
                aria-hidden={index !== position}
                className="w-full shrink-0 grow-0 basis-full pr-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/90"
              >
                {slide.caption ?? slide.alt}
              </p>
            ))}
          </div>
        </div>

        {loop && (
          <div className="flex shrink-0 items-center" role="tablist" aria-label="Choose image">
            {slides.map((slide, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  onClick={() => goTo(index)}
                  aria-label={`Go to image ${index + 1}`}
                  aria-selected={isActive}
                  aria-current={isActive ? "true" : undefined}
                  className="group/dot inline-flex h-6 w-5 items-center justify-center sm:w-6"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-[3px] rounded-full transition-all duration-500 ease-out ${
                      isActive
                        ? "w-5 bg-white"
                        : "w-1.5 bg-white/45 group-hover/dot:bg-white/80"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
