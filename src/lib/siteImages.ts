export interface SiteImageSlot {
  key: string;
  label: string;
  group: string;
  fallback: string;
  alt: string;
  help?: string;
}

/**
 * Every editable image on the public website that is not owned by a package,
 * destination or vehicle record. Keep the keys stable: the admin Site Images
 * screen and the public components both look images up by these keys.
 */
export const SITE_IMAGE_SLOTS: SiteImageSlot[] = [
  {
    key: "home.hero.kashmir",
    label: "Homepage hero — Kashmir",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-kashmir.jpg",
    alt: "Sunlit snow-covered trail winding through tall pine forest toward distant blue mountain ridges",
    help: "First slide of the full-screen homepage carousel.",
  },
  {
    key: "home.hero.tamil-nadu",
    label: "Homepage hero — Tamil Nadu temples",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-temple.jpg",
    alt: "Vividly painted, intricately sculpted gopuram of a Tamil Nadu temple glowing against a clear blue sky",
  },
  {
    key: "home.hero.kerala-backwaters",
    label: "Homepage hero — Kerala backwaters",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-kerala-backwaters.jpg",
    alt: "Traditional Kerala houseboats moored along palm-lined emerald backwaters under a bright blue sky",
  },
  {
    key: "home.hero.kerala-lotus",
    label: "Homepage hero — Kerala lotus ponds",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-kerala-lotus.jpg",
    alt: "Pink lotus blossoms rising above a dense canopy of green lotus leaves on still water",
  },
  {
    key: "home.hero.rajasthan",
    label: "Homepage hero — Rajasthan lake palace",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-rajasthan.jpg",
    alt: "Sunlit cream-coloured City Palace reflected in the deep blue waters of Lake Pichola under a clear sky in Udaipur, Rajasthan",
  },
  {
    key: "home.hero.dubai",
    label: "Homepage hero — Dubai marina at night",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-dubai.jpg",
    alt: "Illuminated Dubai Marina skyscrapers and glowing yachts reflecting on the water at night",
  },
  {
    key: "home.style.family",
    label: "Homepage travel style — Family trips",
    group: "Homepage sections",
    fallback: "/images/packages/thekkady-wildlife.jpg",
    alt: "Misty lake and forest trails for family trips in Kerala",
    help: "Large image tile in the “Browse by the kind of trip you want” section.",
  },
  {
    key: "home.style.honeymoon",
    label: "Homepage travel style — Honeymoon",
    group: "Homepage sections",
    fallback: "/images/packages/varkala-beaches.jpg",
    alt: "Golden-hour coastal cliffs for romantic honeymoon escapes",
  },
  {
    key: "about.hero",
    label: "About page — main photo",
    group: "About page",
    fallback: "/images/about/agency-studio.jpg",
    alt: "Mountain highway winding through the Himalayas",
  },
];

export const SITE_IMAGE_GROUPS = Array.from(
  new Set(SITE_IMAGE_SLOTS.map((slot) => slot.group))
);

export function getSiteImageSlot(key: string): SiteImageSlot | undefined {
  return SITE_IMAGE_SLOTS.find((slot) => slot.key === key);
}
