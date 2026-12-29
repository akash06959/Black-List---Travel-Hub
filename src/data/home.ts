export interface DefaultHeroSlide {
  id: string;
  label: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  imageKey?: string;
  order: number;
}

export const DEFAULT_HERO_SLIDES: DefaultHeroSlide[] = [
  {
    id: "kashmir",
    label: "KASHMIR · HIMALAYAN PEAKS",
    heading: "Kashmir, untouched.",
    description:
      "Snow-dusted peaks, alpine meadows, and serene mountain valleys across northern India.",
    image: "/images/hero/hero-kashmir.jpg",
    imageAlt:
      "Snow-capped Himalayan mountain peaks in Gulmarg, Kashmir under a clear blue sky",
    imageKey: "home.hero.kashmir",
    order: 1,
  },
  {
    id: "tamil-nadu",
    label: "TAMIL NADU · STONE TEMPLES",
    heading: "South India, storied.",
    description:
      "Ancient Dravidian stone temples, golden sunsets, and living heritage across the South.",
    image: "/images/hero/hero-temple.jpg",
    imageAlt:
      "Brihadeeswarar stone temple tower silhouetted against a glowing amber sunset in Tamil Nadu",
    imageKey: "home.hero.tamil-nadu",
    order: 2,
  },
  {
    id: "kerala-paddies",
    label: "KERALA · PADDIES & PALMS",
    heading: "Kerala, at your pace.",
    description:
      "Emerald rice paddies, palm-lined canals, and slow coastal mornings shaped around you.",
    image: "/images/hero/hero-paddies.jpg",
    imageAlt:
      "Lush green rice paddy fields bordered by coconut palms in rural Kerala",
    imageKey: "home.hero.kerala-paddies",
    order: 3,
  },
  {
    id: "rajasthan",
    label: "RAJASTHAN · HERITAGE FORTS",
    heading: "Royal India, timeless.",
    description:
      "Sandstone hilltop citadels, tranquil desert lakes, and centuries-old palace courtyards.",
    image: "/images/hero/hero-rajasthan.jpg",
    imageAlt:
      "Amber Fort sandstone citadel reflected in Maota Lake in Jaipur, Rajasthan",
    imageKey: "home.hero.rajasthan",
    order: 4,
  },
  {
    id: "backwaters",
    label: "ALLEPPEY · BACKWATERS",
    heading: "Drift through quiet waters.",
    description:
      "Private wooden houseboats, spice hills, and restorative stays from coast to hills.",
    image: "/images/hero/hero-kerala.jpg",
    imageAlt:
      "Traditional Kerala houseboats cruising along wide palm-fringed backwaters",
    imageKey: "home.hero.backwaters",
    order: 5,
  },
];
