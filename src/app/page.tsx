import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SecondaryButton } from "@/components/Buttons";
import { SectionHeading } from "@/components/SectionHeading";
import { DestinationCard } from "@/components/DestinationCard";
import { PackageGrid } from "@/components/PackageGrid";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { FleetSection } from "@/components/FleetSection";
import { HomeBookingSection } from "@/components/HomeBookingSection";
import {
  AGENCY_STRENGTHS,
  DESTINATIONS,
  PUBLIC_PACKAGES,
  TRAVEL_STYLES,
} from "@/data/travel";

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "kerala",
    label: "KERALA · PRIVATE JOURNEY",
    heading: "Kerala, at your pace.",
    description: "Backwaters, tea hills, and coastal hideaways planned around how you like to travel.",
    image: "/images/destinations/kerala-backwaters.jpg",
    imageAlt: "Traditional Kerala houseboat moving through palm-lined backwaters",
  },
  {
    id: "munnar",
    label: "MUNNAR · HILL ESCAPE",
    heading: "Above the everyday.",
    description: "Tea gardens, cool mornings, and quiet stays in the heart of the Western Ghats.",
    image: "/images/packages/munnar-weekend.jpg",
    imageAlt: "Misty tea plantation hills in Munnar",
  },
  {
    id: "tamil-nadu",
    label: "TAMIL NADU · CULTURAL JOURNEY",
    heading: "South India, storied.",
    description: "Ancient temples, living traditions, and heritage stays along a thoughtful cultural route.",
    image: "/images/destinations/rajasthan-fort.jpg",
    imageAlt: "Ornate historic stone architecture",
  },
];

function StrengthIcon({ index }: { index: number }) {
  if (index === 0) {
    // MessageCircle-style icon (direct planner support)
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-[var(--color-primary)]"
      >
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      </svg>
    );
  }
  if (index === 1) {
    // Map-style icon (clear inclusions & routes)
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-[var(--color-primary)]"
      >
        <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
        <line x1="9" x2="9" y1="3" y2="18" />
        <line x1="15" x2="15" y1="6" y2="21" />
      </svg>
    );
  }
  // Route-style icon (tailored to your pace)
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 text-[var(--color-primary)]"
    >
      <circle cx="6" cy="19" r="3" />
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
      <circle cx="18" cy="5" r="3" />
    </svg>
  );
}

export default function HomePage() {
  const featuredPackages = PUBLIC_PACKAGES.filter((pkg) => pkg.featured);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader overlay />

      <main className="flex-1">
        {/* A. Full-screen Destination Carousel */}
        <HeroCarousel slides={HERO_SLIDES} />

        <section className="border-b border-[var(--color-border)] bg-[var(--color-primary)] text-white">
          <div className="mx-auto grid max-w-[var(--content-width)] gap-px px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {[
              { label: "6 Kerala tours", href: "/packages", detail: "Backwaters · Hills · Wildlife · Coast" },
              { label: "6 destinations", href: "/destinations/kerala", detail: "Alappuzha · Munnar · Thekkady · Wayanad" },
              { label: "5 to 17 seats", href: "#vehicles", detail: "Traveller · Urbania · 7-seater · 5-seater" },
              { label: "Pickup & drop", href: "#book-a-tour", detail: "Available across Kerala for your trip" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group flex min-h-[104px] items-center justify-between border-t border-white/10 py-5 sm:border-l sm:px-6 lg:border-t-0 first:sm:border-l-0"
              >
                <div>
                  <p className="font-[family-name:var(--font-serif)] text-xl">{item.label}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.1em] text-white/80">{item.detail}</p>
                </div>
                <span aria-hidden="true" className="ml-3 text-lg text-white/70 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* B. Popular destinations — Warm Ivory */}
        <section className="border-b border-[var(--color-border)] bg-[var(--color-section-warm)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 py-14 sm:px-6 md:py-24 lg:px-8">
            <SectionHeading
              eyebrow="Destinations"
              title="The South, seen differently"
              description="Journeys shaped by regional knowledge, considered stays and enough time to experience each place properly."
              action={
                <SecondaryButton href="/destinations">View all destinations</SecondaryButton>
              }
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {DESTINATIONS.map((destination) => (
                <DestinationCard key={destination.slug} destination={destination} />
              ))}
            </div>
          </div>
        </section>

        {/* C. Featured packages — Primary White */}
        <section className="bg-[var(--color-background)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 py-14 sm:px-6 md:py-24 lg:px-8">
            <SectionHeading
              eyebrow="Signature journeys"
              title="Private routes, planned end to end"
              description="Begin with a strong itinerary, then refine the stay, pace, experiences, and transport around you."
              action={<SecondaryButton href="/packages">Explore all packages</SecondaryButton>}
            />

            <div className="mt-12">
              <PackageGrid packages={featuredPackages} />
            </div>

            <p className="mt-8 text-xs text-[var(--color-muted)]">
              Sample package names and starting prices are shown for preview. Confirm availability and final pricing with our team before booking.
            </p>
          </div>
        </section>

        {/* D. Vehicle Fleet — Warm Ivory */}
        <div id="vehicles">
          <FleetSection />
        </div>

        {/* E. Why travel with us — Subtle Sage */}
        <section className="border-y border-[var(--color-border)] bg-[var(--color-section-sage)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 py-14 sm:px-6 md:py-24 lg:px-8">
            <SectionHeading
              eyebrow="Why travel with us"
              title="Straightforward planning from first message to return"
            />

            <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-12">
              {AGENCY_STRENGTHS.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-t border-[var(--color-border)] pt-6"
                >
                  <div className="mb-4">
                    <StrengthIcon index={idx} />
                  </div>
                  <h3 className="text-[22px] leading-snug text-[var(--color-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. Travel styles — Primary White */}
        <section className="bg-[var(--color-background)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 pt-14 pb-8 sm:px-6 md:pt-24 md:pb-12 lg:px-8">
            <SectionHeading
              eyebrow="Travel styles"
              title="Browse by the kind of trip you want"
              description="Filter packages by pace and group type."
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {TRAVEL_STYLES.map((style) => (
                <Link
                  key={style.title}
                  href={`/packages?style=${encodeURIComponent(style.title)}`}
                  className="group flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-primary)]"
                >
                  <div>
                    <h3 className="text-[21px] leading-snug text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)]">
                      {style.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                      {style.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center border-t border-[var(--color-border)] pt-3.5 text-xs font-medium text-[var(--color-primary)]">
                    Browse trips
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* G. Inline Booking Request — Deep Forest Green Panel */}
        <HomeBookingSection />
      </main>

      <SiteFooter />
    </div>
  );
}
