export interface DefaultHeroSlide {
  id: string;
  label: string;
  heading: string;
  description: string;
  /** Short evocative line shown in the glass quote card beside the headline. */
  quote?: string;
  image: string;
  imageAlt: string;
  imageKey?: string;
  order: number;
}

export const DEFAULT_HERO_SLIDES: DefaultHeroSlide[] = [
  {
    id: "kashmir",
    label: "KASHMIR · SNOW TRAILS & PINES",
    heading: "Kashmir, untouched.",
    description:
      "Sunlit snow trails, tall pine forests and silent Himalayan ridges — a private mountain escape planned end to end.",
    quote: "Some quiet you can only find above the treeline.",
    image: "/images/hero/hero-kashmir.jpg",
    imageAlt:
      "Sunlit snow-covered trail winding through tall pine forest toward distant blue mountain ridges",
    imageKey: "home.hero.kashmir",
    order: 1,
  },
  {
    id: "tamil-nadu",
    label: "TAMIL NADU · TEMPLES & HERITAGE",
    heading: "Temples older than time.",
    description:
      "Vividly painted gopurams, living temple courtyards and centuries of stories — an unhurried journey through the deep south.",
    quote: "Walk where a thousand years of stories still breathe.",
    image: "/images/hero/hero-temple.jpg",
    imageAlt:
      "Vividly painted, intricately sculpted gopuram of a Tamil Nadu temple glowing against a clear blue sky",
    imageKey: "home.hero.tamil-nadu",
    order: 2,
  },
  {
    id: "kerala-backwaters",
    label: "KERALA · BACKWATERS & PALMS",
    heading: "Kerala, at your own pace.",
    description:
      "Houseboats moored beneath swaying palms, lazy canals and tropical afternoons — private routes shaped around you.",
    quote: "Slow mornings, warm spice air, and a houseboat all to yourselves.",
    image: "/images/hero/hero-kerala-backwaters.jpg",
    imageAlt:
      "Traditional Kerala houseboats moored along palm-lined emerald backwaters under a bright blue sky",
    imageKey: "home.hero.kerala-backwaters",
    order: 3,
  },
  {
    id: "kerala-lotus",
    label: "KERALA · LOTUS PONDS & STILL WATER",
    heading: "Lotus, in full bloom.",
    description:
      "Pink lotus blossoms rising from still green water, mirror-calm mornings and slow afternoons at your own rhythm.",
    quote: "Lotus on still water. Nowhere else to be.",
    image: "/images/hero/hero-kerala-lotus.jpg",
    imageAlt:
      "Pink lotus blossoms rising above a dense canopy of green lotus leaves on still water",
    imageKey: "home.hero.kerala-lotus",
    order: 4,
  },
  {
    id: "rajasthan",
    label: "RAJASTHAN · PALACES & LAKES",
    heading: "Royal India, unhurried.",
    description:
      "Cream-stone palaces, sapphire lakes and mirrored courtyards — grand heritage with every detail handled for you.",
    quote: "Sleep in palaces. Wander through centuries.",
    image: "/images/hero/hero-rajasthan.jpg",
    imageAlt:
      "Sunlit cream-coloured City Palace reflected in the deep blue waters of Lake Pichola under a clear sky in Udaipur, Rajasthan",
    imageKey: "home.hero.rajasthan",
    order: 5,
  },
  {
    id: "dubai",
    label: "DUBAI · MARINA AFTER DARK",
    heading: "Dubai, beyond the skyline.",
    description:
      "Turquoise marinas, golden dunes and a skyline that lights up after dark — a short luxury escape, arranged end to end.",
    quote: "Dunes at sunset, city lights after dark.",
    image: "/images/hero/hero-dubai.jpg",
    imageAlt:
      "Illuminated Dubai Marina skyscrapers and glowing yachts reflecting on the water at night",
    imageKey: "home.hero.dubai",
    order: 6,
  },
];
