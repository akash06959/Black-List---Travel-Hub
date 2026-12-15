import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SecondaryButton } from "@/components/Buttons";
import { SectionHeading } from "@/components/SectionHeading";
import { PackageGrid } from "@/components/PackageGrid";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { FleetSection } from "@/components/FleetSection";
import { HomeBookingSection } from "@/components/HomeBookingSection";
import {
  AGENCY_INFO,
  AGENCY_STRENGTHS,
  DESTINATIONS,
  PUBLIC_PACKAGES,
  TRAVEL_STYLES,
} from "@/data/travel";

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "kashmir",
    label: "KASHMIR · HIMALAYAN PEAKS",
    heading: "Kashmir, untouched.",
    description: "Snow-dusted peaks, alpine meadows, and serene mountain valleys across northern India.",
    image: "/images/hero/hero-kashmir.jpg",
    imageAlt: "Snow-capped Himalayan mountain peaks in Gulmarg, Kashmir under a clear blue sky",
  },
  {
    id: "tamil-nadu",
    label: "TAMIL NADU · STONE TEMPLES",
    heading: "South India, storied.",
    description: "Ancient Dravidian stone temples, golden sunsets, and living heritage across the South.",
    image: "/images/hero/hero-temple.jpg",
    imageAlt: "Brihadeeswarar stone temple tower silhouetted against a glowing amber sunset in Tamil Nadu",
  },
  {
    id: "kerala-paddies",
    label: "KERALA · PADDIES & PALMS",
    heading: "Kerala, at your pace.",
    description: "Emerald rice paddies, palm-lined canals, and slow coastal mornings shaped around you.",
    image: "/images/hero/hero-paddies.jpg",
    imageAlt: "Lush green rice paddy fields bordered by coconut palms in rural Kerala",
  },
  {
    id: "rajasthan",
    label: "RAJASTHAN · HERITAGE FORTS",
    heading: "Royal India, timeless.",
    description: "Sandstone hilltop citadels, tranquil desert lakes, and centuries-old palace courtyards.",
    image: "/images/hero/hero-rajasthan.jpg",
    imageAlt: "Amber Fort sandstone citadel reflected in Maota Lake in Jaipur, Rajasthan",
  },
  {
    id: "backwaters",
    label: "ALLEPPEY · BACKWATERS",
    heading: "Drift through quiet waters.",
    description: "Private wooden houseboats, spice hills, and restorative stays from coast to hills.",
    image: "/images/hero/hero-kerala.jpg",
    imageAlt: "Traditional Kerala houseboats cruising along wide palm-fringed backwaters",
  },
];

export default function HomePage() {
  const featuredPackages = PUBLIC_PACKAGES.filter((pkg) => pkg.featured);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader overlay />

      <main className="flex-1">
        {/* A. Full-screen Destination Carousel */}
        <HeroCarousel slides={HERO_SLIDES} />

        {/* B. Popular destinations — Editorial Magazine Layout */}
        <section id="destinations" className="border-b border-[var(--color-border)] bg-[var(--color-section-warm)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 md:py-32 lg:px-8">
            <SectionHeading
              eyebrow="Destinations"
              title="The South, seen differently"
              description="Considered stays, quieter routes, and enough time to experience each place properly."
              action={
                <SecondaryButton href="/destinations">View all destinations</SecondaryButton>
              }
            />

            <div className="mt-16 space-y-16 md:space-y-20">
              {DESTINATIONS.map((destination, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                  <article
                    key={destination.slug}
                    className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
                  >
                    <Link
                      href={`/destinations/${destination.slug}`}
                      className={`group relative block aspect-[4/3] overflow-hidden border border-[var(--color-border)] bg-[var(--color-soft-accent)] shadow-[var(--shadow-image)] lg:col-span-6 lg:aspect-[16/10] ${
                        isReversed ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={destination.image}
                        alt={destination.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                        fill
                        sizes="(max-width: 1024px) 100vw, (max-width: 1440px) 50vw, 680px"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 border border-white/25"
                      />
                    </Link>

                    <div className={`lg:col-span-6 lg:px-4 ${isReversed ? "lg:order-1" : ""}`}>
                      <div className="flex items-center gap-3">
                        <span aria-hidden="true" className="h-px w-7 bg-[var(--color-accent)]" />
                        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                          {destination.region} · 0{idx + 1}
                        </p>
                      </div>
                      <h3 className="mt-5 text-[36px] font-normal leading-[1.02] tracking-[-0.02em] text-[var(--color-text)] md:text-[48px]">
                        <Link
                          href={`/destinations/${destination.slug}`}
                          className="transition-colors duration-300 hover:text-[var(--color-accent)]"
                        >
                          {destination.name}
                        </Link>
                      </h3>
                      <p className="mt-5 max-w-md text-[15px] leading-[1.85] text-[var(--color-muted)] md:text-base">
                        {destination.tagline}
                      </p>

                      <div className="mt-9">
                        <Link
                          href={`/destinations/${destination.slug}`}
                          className="editorial-link text-[var(--color-accent)] transition-colors duration-300 hover:text-[var(--color-text)]"
                        >
                          Explore {destination.name}
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pull quote — brand statement */}
        <section id="quote" className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-6 md:py-36 lg:px-8">
            <span aria-hidden="true" className="mx-auto block h-px w-14 bg-[var(--color-accent)]" />
            <blockquote className="mt-10 font-[family-name:var(--font-serif)] text-[30px] font-normal leading-[1.25] text-[var(--color-text)] md:text-[48px]">
              “{AGENCY_INFO.tagline}”
            </blockquote>
            <p className="mt-9 text-[10px] font-medium uppercase tracking-[0.26em] text-[var(--color-muted)]">
              Thekkady Road · Kumily · Kerala
            </p>
          </div>
        </section>

        {/* C. Featured packages — Primary White */}
        <section id="packages" className="bg-[var(--color-background)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 md:py-32 lg:px-8">
            <SectionHeading
              eyebrow="Signature journeys"
              title="Private routes, planned end to end"
              description="Start with a strong itinerary, then refine the stay, pace, and transport around you."
              action={<SecondaryButton href="/packages">Explore all packages</SecondaryButton>}
            />

            <div className="mt-16">
              <PackageGrid packages={featuredPackages} />
            </div>

            <p className="mt-12 max-w-2xl border-l border-[var(--color-accent)] pl-5 text-[11px] leading-[1.8] text-[var(--color-muted)]">
              Sample package names and starting prices are shown for preview. Confirm availability and final pricing with our team before booking.
            </p>
          </div>
        </section>

        {/* D. Vehicle Fleet — Warm Ivory */}
        <div id="vehicles">
          <FleetSection />
        </div>

        {/* E. Why travel with us — Subtle Sage */}
        <section id="why" className="border-b border-[var(--color-border)] bg-[var(--color-section-sage)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 md:py-32 lg:px-8">
            <SectionHeading
              eyebrow="Why travel with us"
              title="Straightforward planning from first message to return"
            />

            <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-3">
              {AGENCY_STRENGTHS.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-t border-[var(--color-accent-soft)] pt-8"
                >
                  <p className="font-[family-name:var(--font-serif)] text-[44px] leading-none text-[var(--color-accent)]">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-6 text-[27px] font-normal leading-snug text-[var(--color-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.8] text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* E. Travel styles — Editorial Image-Led Showcase */}
        <section id="styles" className="bg-[var(--color-background)]">
          <div className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 md:py-32 lg:px-8">
            <SectionHeading
              eyebrow="Travel styles"
              title="Browse by the kind of trip you want"
              description="Filter packages by pace and group type."
            />

            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {TRAVEL_STYLES.slice(0, 2).map((style, idx) => {
                const styleImages = [
                  {
                    src: "/images/packages/thekkady-wildlife.jpg",
                    alt: "Misty lake and forest trails for family trips in Kerala",
                  },
                  {
                    src: "/images/packages/varkala-beaches.jpg",
                    alt: "Golden-hour coastal cliffs for romantic honeymoon escapes",
                  },
                ];
                const img = styleImages[idx];
                return (
                  <Link
                    key={style.title}
                    href={`/packages?style=${encodeURIComponent(style.title)}`}
                    className="group relative flex aspect-[4/3] items-end overflow-hidden border border-[var(--color-border)] bg-[var(--color-hero-bg)] p-7 md:aspect-[4/5] md:p-10"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 border border-white/20"
                    />
                    <div className="relative z-10 text-white">
                      <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                        0{idx + 1} · Travel style
                      </p>
                      <h3 className="mt-4 text-[32px] font-normal leading-[1.05] md:text-[42px]">{style.title}</h3>
                      <span className="editorial-link mt-8 text-white">
                        Browse trips
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-14">
              {TRAVEL_STYLES.slice(2).map((style) => (
                <Link
                  key={style.title}
                  href={`/packages?style=${encodeURIComponent(style.title)}`}
                  className="group flex flex-col justify-between border-t border-[var(--color-accent-soft)] pt-8 transition-colors duration-300 hover:border-[var(--color-accent)]"
                >
                  <div>
                    <h3 className="text-[27px] font-normal leading-snug text-[var(--color-text)] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                      {style.title}
                    </h3>
                    <p className="mt-4 text-sm leading-[1.8] text-[var(--color-muted)]">
                      {style.description}
                    </p>
                  </div>
                  <span className="editorial-link mt-8 text-[var(--color-accent)] transition-colors duration-300 group-hover:text-[var(--color-text)]">
                    Browse trips
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* G. Inline Booking Request — Ink Panel */}
        <HomeBookingSection />
      </main>

      <SiteFooter />
    </div>
  );
}
