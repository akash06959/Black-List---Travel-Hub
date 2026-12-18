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
    alt: "Snow-capped Himalayan mountain peaks in Gulmarg, Kashmir under a clear blue sky",
    help: "First slide of the full-screen homepage carousel.",
  },
  {
    key: "home.hero.tamil-nadu",
    label: "Homepage hero — Tamil Nadu temples",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-temple.jpg",
    alt: "Brihadeeswarar stone temple tower silhouetted against a glowing amber sunset in Tamil Nadu",
  },
  {
    key: "home.hero.kerala-paddies",
    label: "Homepage hero — Kerala paddy fields",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-paddies.jpg",
    alt: "Lush green rice paddy fields bordered by coconut palms in rural Kerala",
  },
  {
    key: "home.hero.rajasthan",
    label: "Homepage hero — Rajasthan forts",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-rajasthan.jpg",
    alt: "Amber Fort sandstone citadel reflected in Maota Lake in Jaipur, Rajasthan",
  },
  {
    key: "home.hero.backwaters",
    label: "Homepage hero — Alleppey backwaters",
    group: "Homepage hero carousel",
    fallback: "/images/hero/hero-kerala.jpg",
    alt: "Traditional Kerala houseboats cruising along wide palm-fringed backwaters",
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
  {
    key: "destination.tamil-nadu.extra",
    label: "Tamil Nadu destination — extra carousel photo",
    group: "Destination pages",
    fallback: "/images/hero/hero-tamil-nadu.jpg",
    alt: "Shore Temple stone monument on the coast of Mahabalipuram, Tamil Nadu",
    help: "Shown in the photo carousel on the Tamil Nadu destination page.",
  },
];

export const SITE_IMAGE_GROUPS = Array.from(
  new Set(SITE_IMAGE_SLOTS.map((slot) => slot.group))
);

export function getSiteImageSlot(key: string): SiteImageSlot | undefined {
  return SITE_IMAGE_SLOTS.find((slot) => slot.key === key);
}
