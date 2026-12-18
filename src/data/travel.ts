export type TravelStyle =
  | "Family trips"
  | "Honeymoon"
  | "Adventure"
  | "Group tours"
  | "Weekend getaways";

export type RegionCategory = "India" | "International";

export interface Destination {
  slug: string;
  name: string;
  region: RegionCategory;
  tagline: string;
  description: string;
  bestTimeToVisit: string;
  image: string;
  imageAlt: string;
  /** Additional photos shown in the destination page carousel after the main image. */
  gallery: {
    src: string;
    alt: string;
  }[];
  highlights: string[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TravelPackage {
  slug: string;
  name: string;
  destinationSlug: string;
  destinationName: string;
  places: string;
  duration: string;
  durationDays: number;
  startingPrice: number;
  priceDisplay: string;
  priceCondition: string;
  travelStyle: TravelStyle;
  featured?: boolean;
  coverImage: string;
  coverImageAlt: string;
  gallery: {
    src: string;
    alt: string;
  }[];
  overview: string;
  suitableFor: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  importantInfo: string[];
}

export type EnquiryStatus = "New" | "In Discussion" | "Quoted" | "Confirmed" | "Closed";
export type PaymentStatus = "Pending" | "Partial" | "Paid" | "Not Applicable";

export interface EnquiryRecord {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  packageSlug?: string;
  packageName: string;
  travelDates: string;
  travellers: number;
  notes: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface BookingRecord {
  id: string;
  referenceCode: string;
  customerName: string;
  packageName: string;
  departureDate: string;
  travellers: number;
  totalGuidance: string;
  paymentStatus: PaymentStatus;
  bookingStatus: "Awaiting Confirmation" | "Confirmed" | "Completed";
}

export interface VehicleOption {
  id: string;
  name: string;
  modelName: string;
  capacity: string;
  exteriorColor: string;
  colorSwatch: string;
  climate: string;
  seating: string;
  luggage: string;
  bestFor: string;
  image: string;
  imageAlt: string;
}

export const AGENCY_INFO = {
  name: "Black List Travel Hub",
  shortName: "Black List",
  tagline: "Your travel is our responsibility. Do travel, make memories.",
  email: "hello@blacklisttravelhub.com",
  phone: "+91 6238-324918",
  phones: ["+91 6238-324918", "+91 8075-960157"],
  address: "Thekkady Road, Kumily, Kerala 685509",
  officeHours: "Monday to Saturday, 9:30 AM – 6:30 PM IST",
  responseNote: "A dedicated trip curator responds within one business day.",
};

export const FLEET_VEHICLES: VehicleOption[] = [
  {
    id: "traveller",
    name: "Traveller",
    modelName: "Force Traveller 4020",
    capacity: "17 seats",
    exteriorColor: "Classic White",
    colorSwatch: "#F3F2EE",
    climate: "AC / Non-AC",
    seating: "Pushback seats",
    luggage: "Roof luggage carrier",
    bestFor: "Group tours, extended families, and multi-day Kerala circuits.",
    image: "/images/vehicles/traveller.jpg",
    imageAlt: "Classic white 17-seater Force Traveller on a misty Munnar tea plantation road",
  },
  {
    id: "urbania",
    name: "Urbania",
    modelName: "Force Urbania Luxury",
    capacity: "17 seats",
    exteriorColor: "Pearl White",
    colorSwatch: "#E8E6E1",
    climate: "Dual roof AC",
    seating: "Reclining captain seats",
    luggage: "Dedicated rear boot & USB ports",
    bestFor: "Executive group travel with extra legroom and quiet cabin comfort.",
    image: "/images/vehicles/urbania.jpg",
    imageAlt: "Pearl white 17-seater Force Urbania van beside palm-lined Kerala backwaters",
  },
  {
    id: "seven-seater",
    name: "7-Seater SUV",
    modelName: "Toyota Innova Crysta",
    capacity: "7 seats",
    exteriorColor: "Avant-Garde Bronze",
    colorSwatch: "#6E5744",
    climate: "Dual-zone AC",
    seating: "Captain / bench seating",
    luggage: "4-suitcase boot space",
    bestFor: "Family holidays and hill-station drives through Munnar and Wayanad.",
    image: "/images/vehicles/suv.jpg",
    imageAlt: "Bronze metallic Toyota Innova Crysta 7-seater on a green road in Wayanad, Kerala",
  },
  {
    id: "five-seater",
    name: "5-Seater Sedan",
    modelName: "Honda City / Swift Dzire",
    capacity: "5 seats",
    exteriorColor: "Slate Blue",
    colorSwatch: "#2F455C",
    climate: "Climate-control AC",
    seating: "Comfortable rear legroom",
    luggage: "3-suitcase boot space",
    bestFor: "Couples, solo travellers, and point-to-point airport transfers.",
    image: "/images/vehicles/sedan.jpg",
    imageAlt: "Slate blue 5-seater touring sedan along a palm-lined coastal road in Kerala",
  },
];

export const TRAVEL_STYLES: {
  title: TravelStyle;
  description: string;
}[] = [
  {
    title: "Family trips",
    description: "Comfortable pacing, vetted stays, and private transfers suited for all ages.",
  },
  {
    title: "Honeymoon",
    description: "Unhurried itineraries with scenic stays and quiet time built in.",
  },
  {
    title: "Adventure",
    description: "Western Ghats drives, plantation walks, and active days guided by local specialists.",
  },
  {
    title: "Group tours",
    description: "Small-group departures with clear schedules and shared local experiences.",
  },
  {
    title: "Weekend getaways",
    description: "Short, well-timed breaks designed around minimal transit time.",
  },
];

export const AGENCY_STRENGTHS = [
  {
    title: "One dedicated trip curator",
    description:
      "A single travel expert listens to your pace, preferences, and priorities from first conversation to return.",
  },
  {
    title: "Thoughtful stays, handpicked",
    description:
      "We shortlist characterful resorts, heritage hotels, private villas, and houseboats suited to your journey.",
  },
  {
    title: "Completely tailored",
    description:
      "Refine every route, hotel tier, transfer, dining choice, and experience before anything is confirmed.",
  },
];

export const DESTINATIONS: Destination[] = [
  {
    slug: "kerala",
    name: "Kerala",
    region: "India",
    tagline: "Backwaters, misty hills, spice gardens, and restorative coastlines.",
    description:
      "Move between Fort Kochi’s old-world lanes, Munnar’s elevated plantations, Thekkady’s spice country, and a private Alleppey houseboat.",
    bestTimeToVisit: "September to March for clear coastal weather and cool hill stations.",
    image: "/images/destinations/kerala-hero.jpg",
    imageAlt: "Wooden canoes along a palm-lined Kerala backwater canal in warm afternoon light",
    gallery: [
      {
        src: "/images/destinations/kerala-backwaters.jpg",
        alt: "Private wooden houseboat gliding through golden-hour Alleppey backwaters",
      },
      {
        src: "/images/packages/munnar-weekend.jpg",
        alt: "Misty hills and tea plantations in Munnar",
      },
      {
        src: "/images/packages/thekkady-wildlife.jpg",
        alt: "Misty Periyar lake and tropical forest sanctuary in Thekkady",
      },
      {
        src: "/images/packages/varkala-beaches.jpg",
        alt: "Palm-lined red laterite cliffs overlooking Varkala beach at golden hour",
      },
      {
        src: "/images/packages/kochi-heritage.jpg",
        alt: "Fort Kochi heritage lane and Chinese fishing nets at sunset",
      },
      {
        src: "/images/packages/wayanad-forest.jpg",
        alt: "Misty emerald rainforest hills and stream in Wayanad at dawn",
      },
    ],
    highlights: ["Fort Kochi & Mararikulam", "Munnar & Wayanad", "Private Alleppey Houseboat"],
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    region: "India",
    tagline: "Temple towns, cool hill stations, and storied coastal drives.",
    description:
      "Explore Dravidian temple cities, Chettinad’s heritage mansions, Mahabalipuram’s stone coast, and the quiet roads of Ooty and Kodaikanal.",
    bestTimeToVisit: "October to March for temples and cultural circuits; April to June for hill stations.",
    image: "/images/destinations/tamil-nadu-temple.jpg",
    imageAlt: "Carved Dravidian stone temple colonnade in Tamil Nadu at golden hour",
    gallery: [
      {
        src: "/images/hero/hero-tamil-nadu.jpg",
        alt: "Shore Temple stone monument on the coast of Mahabalipuram, Tamil Nadu",
      },
    ],
    highlights: ["Madurai & Chettinad", "Mahabalipuram Coast", "Ooty & Kodaikanal"],
  },
];

export const PACKAGES: TravelPackage[] = [
  {
    slug: "kashmir-valley-escape",
    name: "A Slower Kind of Kashmir",
    destinationSlug: "kashmir",
    destinationName: "Kashmir",
    places: "Srinagar · Gulmarg · Pahalgam",
    duration: "6 Days / 5 Nights",
    durationDays: 6,
    startingPrice: 28500,
    priceDisplay: "From ₹28,500",
    priceCondition: "Per person on twin-sharing basis (excludes airfare)",
    travelStyle: "Family trips",
    featured: false,
    coverImage: "/images/packages/kashmir-cover.jpg",
    coverImageAlt: "Kashmir valley and Dal Lake shikara view",
    gallery: [
      {
        src: "/images/gallery/kashmir-lake.jpg",
        alt: "Morning reflections on Dal Lake in Srinagar",
      },
      {
        src: "/images/gallery/kashmir-meadows.jpg",
        alt: "Open green meadows and pine slopes in Gulmarg",
      },
    ],
    overview:
      "Designed for travellers who want to experience Kashmir without rushing from point to point. Stay on a traditional Dal Lake houseboat, spend unhurried afternoons in Pahalgam’s pine valleys, and take a day trip to Gulmarg.",
    suitableFor: "Families, couples, and first-time visitors to Kashmir.",
    itinerary: [
      {
        day: 1,
        title: "Arrive in Srinagar & Dal Lake Houseboat",
        description:
          "Airport pickup and transfer to your Dal Lake houseboat. Enjoy a calm evening shikara ride as the sun sets behind the Zabarwan hills.",
      },
      {
        day: 2,
        title: "Srinagar Gardens & Old City Walk",
        description:
          "Visit Nishat Bagh and Shalimar Bagh, followed by a relaxed afternoon exploring local craft workshops and Hazratbal.",
      },
      {
        day: 3,
        title: "Day Excursion to Gulmarg",
        description:
          "Drive through poplar-lined roads to Gulmarg’s high meadows. Optional Gondola ride to Phase 1 or Phase 2 depending on weather.",
      },
      {
        day: 4,
        title: "Drive to Pahalgam via Saffron Fields",
        description:
          "Head south to Pahalgam along the Lidder River, stopping at Pampore saffron fields and Awantipora ruins on the way.",
      },
      {
        day: 5,
        title: "Aru & Betaab Valley Exploration",
        description:
          "Spend a full day in Pahalgam visiting Aru Valley and Betaab Valley with time for gentle riverside walks.",
      },
      {
        day: 6,
        title: "Return to Srinagar Airport",
        description:
          "Morning breakfast and private transfer to Srinagar Airport for your onward flight.",
      },
    ],
    inclusions: [
      "5 nights accommodation (1 night houseboat, 4 nights hotels)",
      "Daily breakfast and dinner at all stays",
      "Private chauffeur-driven vehicle for all transfers and sightseeing",
      "1-hour evening shikara ride on Dal Lake",
      "All tolls, parking, and driver allowances",
    ],
    exclusions: [
      "Domestic flights or train tickets to Srinagar",
      "Gulmarg Gondola tickets and pony rides",
      "Lunches, personal expenses, and travel insurance",
      "Local union cab charges required in Pahalgam valleys",
    ],
    importantInfo: [
      "Sample package guidance: final pricing depends on travel dates and hotel category.",
      "Prepaid SIM cards from outside Jammu & Kashmir do not work in the region; postpaid connections work normally.",
      "Check-in and Gondola timings are subject to local weather conditions.",
    ],
  },
  {
    slug: "alleppey-backwater-houseboat",
    name: "Alleppey Backwater Houseboat",
    destinationSlug: "kerala",
    destinationName: "Alappuzha",
    places: "Alappuzha · Kumarakom Canals",
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    startingPrice: 18500,
    priceDisplay: "From ₹18,500",
    priceCondition: "Per person on twin-sharing basis (meals cooked on board)",
    travelStyle: "Honeymoon",
    featured: true,
    coverImage: "/images/destinations/kerala-backwaters.jpg",
    coverImageAlt: "Private wooden houseboat gliding through golden-hour Alleppey backwaters",
    gallery: [
      {
        src: "/images/gallery/kerala-boat.jpg",
        alt: "Private Alleppey houseboat on palm-lined canals",
      },
      {
        src: "/images/destinations/kerala-backwaters.jpg",
        alt: "Golden hour view across Kerala backwaters",
      },
    ],
    overview:
      "Drift through palm-lined canals on a private Kerala houseboat with fresh local meals cooked on board, paired with a calm lakeside stay in Kumarakom.",
    suitableFor: "Couples, honeymooners, and families seeking a unhurried water-side break.",
    itinerary: [
      {
        day: 1,
        title: "Arrive in Alappuzha & Board Private Houseboat",
        description:
          "Welcome aboard at noon. Cruise past paddy fields and village waterways with traditional Kerala lunch, evening tea, and dinner served on deck.",
      },
      {
        day: 2,
        title: "Morning Canal Cruise & Kumarakom Village Walk",
        description:
          "Wake up to quiet backwater views, disembark after breakfast, and check into a lakeside resort for canoeing and sunset views.",
      },
      {
        day: 3,
        title: "Return Transfer to Kochi",
        description:
          "Leisurely breakfast followed by private pickup and drop to Cochin Airport or railway station.",
      },
    ],
    inclusions: [
      "1 night private houseboat stay with all meals cooked on board",
      "1 night lakeside resort stay with breakfast",
      "Private AC vehicle for pickup, drop, and transfers",
    ],
    exclusions: [
      "Flights or train tickets to Kerala",
      "Optional Ayurvedic spa treatments and personal expenses",
    ],
    importantInfo: [
      "Houseboat cruising pauses at 5:30 PM per local backwater regulations.",
    ],
  },
  {
    slug: "munnar-tea-hills",
    name: "Munnar Tea Hills Escape",
    destinationSlug: "kerala",
    destinationName: "Munnar",
    places: "Kochi · Munnar · Western Ghats",
    duration: "4 Days / 3 Nights",
    durationDays: 4,
    startingPrice: 21000,
    priceDisplay: "From ₹21,000",
    priceCondition: "Per person on twin-sharing basis",
    travelStyle: "Weekend getaways",
    featured: true,
    coverImage: "/images/packages/munnar-weekend.jpg",
    coverImageAlt: "Misty hills and tea plantations in Munnar",
    gallery: [
      {
        src: "/images/gallery/kerala-tea.jpg",
        alt: "Munnar tea gardens in morning mist",
      },
      {
        src: "/images/packages/kerala-cover.jpg",
        alt: "Scenic Western Ghats valley",
      },
    ],
    overview:
      "Misty mornings, rolling tea estates, and mountain viewpoints in the Western Ghats—paced for cool air and minimal transit.",
    suitableFor: "Families, couples, and weekend travellers from Bengaluru, Chennai, or Kochi.",
    itinerary: [
      {
        day: 1,
        title: "Kochi Pickup & Drive to Munnar",
        description: "Scenic drive up into the Western Ghats with stops at Cheeyappara and Valara waterfalls.",
      },
      {
        day: 2,
        title: "Eravikulam, Tea Museum & Viewpoints",
        description: "Morning visit to Eravikulam National Park, Tea Museum, and Mattupetty Dam.",
      },
      {
        day: 3,
        title: "Top Station & Spice Estate Walk",
        description: "Drive out to Top Station ridge and enjoy a quiet afternoon amid cardamom and tea gardens.",
      },
      {
        day: 4,
        title: "Return to Kochi",
        description: "Breakfast at the hill resort and private drop at Cochin Airport or station.",
      },
    ],
    inclusions: [
      "3 nights hillside stay with daily breakfast",
      "Private AC vehicle with experienced hill driver",
      "All tolls, parking, and driver allowances",
    ],
    exclusions: [
      "Airfare or rail travel",
      "National park entry tickets and personal meals",
    ],
    importantInfo: [
      "Eravikulam National Park closes briefly in Feb–Mar for Nilgiri Tahr calving season.",
    ],
  },
  {
    slug: "thekkady-periyar-wildlife",
    name: "Thekkady & Periyar Wildlife",
    destinationSlug: "kerala",
    destinationName: "Thekkady",
    places: "Thekkady · Periyar · Spice Hills",
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    startingPrice: 17500,
    priceDisplay: "From ₹17,500",
    priceCondition: "Per person on twin-sharing basis",
    travelStyle: "Adventure",
    featured: true,
    coverImage: "/images/packages/thekkady-wildlife.jpg",
    coverImageAlt: "Misty Periyar lake and tropical forest sanctuary in Thekkady",
    gallery: [
      {
        src: "/images/gallery/kerala-tea.jpg",
        alt: "Spice and tea hills along the Western Ghats",
      },
    ],
    overview:
      "Boat safaris on Periyar Lake, guided spice plantation walks, and quiet forest trails around Periyar Tiger Reserve.",
    suitableFor: "Nature lovers, families, and small groups.",
    itinerary: [
      {
        day: 1,
        title: "Arrive in Thekkady & Spice Garden Walk",
        description: "Check in near Kumily and tour a working cardamom, pepper, and vanilla plantation.",
      },
      {
        day: 2,
        title: "Periyar Lake Boat Safari & Forest Trail",
        description: "Early morning boat cruise across Periyar Lake for wildlife spotting, followed by a guided nature walk.",
      },
      {
        day: 3,
        title: "Departure Transfer",
        description: "Morning breakfast and private drop to Kochi or Madurai.",
      },
    ],
    inclusions: [
      "2 nights stay near Periyar with daily breakfast",
      "Private AC vehicle for transfers and local sightseeing",
    ],
    exclusions: [
      "Periyar boat safari tickets and forest entry fees",
      "Meals not listed above",
    ],
    importantInfo: [
      "Early morning boat slots are recommended for better wildlife sightings.",
    ],
  },
  {
    slug: "varkala-kovalam-beaches",
    name: "Varkala & Kovalam Beaches",
    destinationSlug: "kerala",
    destinationName: "Varkala · Kovalam",
    places: "Varkala Cliff · Kovalam Coast",
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    startingPrice: 24500,
    priceDisplay: "From ₹24,500",
    priceCondition: "Per person on twin-sharing basis",
    travelStyle: "Family trips",
    featured: false,
    coverImage: "/images/packages/varkala-beaches.jpg",
    coverImageAlt: "Palm-lined red laterite cliffs overlooking Varkala beach at golden hour",
    gallery: [
      {
        src: "/images/gallery/kerala-boat.jpg",
        alt: "Calm waters near Kerala coast",
      },
    ],
    overview:
      "Cliff-top sunsets in Varkala and easy beach days in Kovalam, with optional mangrove kayaking and coastal temple visits.",
    suitableFor: "Couples, friends, and families looking for a relaxed coastal holiday.",
    itinerary: [
      {
        day: 1,
        title: "Trivandrum Pickup & Varkala Cliff",
        description: "Arrive at Trivandrum and transfer to Varkala for sunset walks along the red laterite cliffs.",
      },
      {
        day: 2,
        title: "Varkala Beach & Munroe Island",
        description: "Optional morning kayak through Munroe Island mangroves and afternoon by the Arabian Sea.",
      },
      {
        day: 3,
        title: "Coastal Drive to Kovalam",
        description: "Transfer south to Kovalam Lighthouse Beach and check into your sea-facing resort.",
      },
      {
        day: 4,
        title: "Kovalam Leisure & Ayurveda",
        description: "Full free day for swimming, local seafood, or a traditional Ayurvedic massage.",
      },
      {
        day: 5,
        title: "Departure from Trivandrum",
        description: "Private transfer to Trivandrum Airport or railway station.",
      },
    ],
    inclusions: [
      "4 nights coastal hotel stays with daily breakfast",
      "Private AC vehicle for Trivandrum pickup, coastal transfer, and drop",
    ],
    exclusions: [
      "Flights or train tickets",
      "Water sports and spa treatments",
    ],
    importantInfo: [
      "October to March offers the calmest sea conditions.",
    ],
  },
  {
    slug: "kochi-heritage-weekend",
    name: "Kochi Heritage Weekend",
    destinationSlug: "kerala",
    destinationName: "Fort Kochi",
    places: "Fort Kochi · Mattancherry",
    duration: "2 Days / 1 Night",
    durationDays: 2,
    startingPrice: 9800,
    priceDisplay: "From ₹9,800",
    priceCondition: "Per person on twin-sharing basis",
    travelStyle: "Weekend getaways",
    featured: false,
    coverImage: "/images/packages/kochi-heritage.jpg",
    coverImageAlt: "Fort Kochi heritage lane and Chinese fishing nets at sunset",
    gallery: [
      {
        src: "/images/gallery/kerala-boat.jpg",
        alt: "Harbour and backwater views in Kochi",
      },
    ],
    overview:
      "Chinese fishing nets, spice markets, art cafes, and colonial streets in old Fort Kochi—an easy two-day cultural reset.",
    suitableFor: "Short-break travellers, solo visitors, and couples.",
    itinerary: [
      {
        day: 1,
        title: "Fort Kochi Walk & Sunset Nets",
        description: "Check into a heritage bungalow, visit St. Francis Church and Chinese fishing nets, and catch an evening Kathakali performance.",
      },
      {
        day: 2,
        title: "Mattancherry Spice Markets & Departure",
        description: "Morning stroll through Jew Town and Dutch Palace before airport or station drop.",
      },
    ],
    inclusions: [
      "1 night heritage stay in Fort Kochi with breakfast",
      "Private pickup and drop transfers",
    ],
    exclusions: [
      "Monument entry tickets and cultural show passes",
    ],
    importantInfo: [
      "Ideal to combine with an Munnar or Alleppey extension.",
    ],
  },
  {
    slug: "wayanad-forest-retreat",
    name: "Wayanad Forest Retreat",
    destinationSlug: "kerala",
    destinationName: "Wayanad",
    places: "Wayanad · Edakkal · Banasura",
    duration: "4 Days / 3 Nights",
    durationDays: 4,
    startingPrice: 19500,
    priceDisplay: "From ₹19,500",
    priceCondition: "Per person on twin-sharing basis",
    travelStyle: "Group tours",
    featured: false,
    coverImage: "/images/packages/wayanad-forest.jpg",
    coverImageAlt: "Misty emerald rainforest hills and stream in Wayanad at dawn",
    gallery: [
      {
        src: "/images/packages/munnar-weekend.jpg",
        alt: "Misty mornings in northern Kerala hills",
      },
    ],
    overview:
      "Waterfalls, ancient caves, and jungle stays in the green north of Kerala—built for families and friend groups.",
    suitableFor: "Groups, families, and nature travellers.",
    itinerary: [
      {
        day: 1,
        title: "Calicut Pickup & Wayanad Ghat Drive",
        description: "Climb the scenic Thamarassery hairpin bends into Wayanad and settle into your forest resort.",
      },
      {
        day: 2,
        title: "Edakkal Caves & Soochipara Falls",
        description: "Morning hike up to ancient Edakkal petroglyphs followed by Soochipara Waterfalls.",
      },
      {
        day: 3,
        title: "Banasura Sagar Dam & Wildlife",
        description: "Visit India’s largest earthen dam and take an afternoon wildlife drive near Muthanga.",
      },
      {
        day: 4,
        title: "Return to Calicut",
        description: "Breakfast and private transfer to Kozhikode Airport or railway station.",
      },
    ],
    inclusions: [
      "3 nights forest/plantation stay with daily breakfast",
      "Private AC vehicle (Sedan, SUV, or Traveller based on group size)",
    ],
    exclusions: [
      "Travel to Kozhikode/Mysuru",
      "Entry tickets and jeep safari charges",
    ],
    importantInfo: [
      "Traveller and Urbania options available for 8–17 person groups.",
    ],
  },
  {
    slug: "dubai-city-and-desert",
    name: "A Little More Dubai",
    destinationSlug: "dubai",
    destinationName: "Dubai",
    places: "Old Dubai · Downtown · Desert",
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    startingPrice: 41000,
    priceDisplay: "From ₹41,000",
    priceCondition: "Per person on twin-sharing basis (excludes flights & visa)",
    travelStyle: "Group tours",
    featured: false,
    coverImage: "/images/packages/dubai-cover.jpg",
    coverImageAlt: "Dubai city skyline and golden desert dunes",
    gallery: [
      {
        src: "/images/gallery/dubai-creek.jpg",
        alt: "Traditional abra boats crossing Dubai Creek",
      },
      {
        src: "/images/gallery/dubai-dunes.jpg",
        alt: "Late afternoon desert dunes outside Dubai",
      },
    ],
    overview:
      "Combine Dubai’s historic creek neighbourhoods with its modern waterfront and an evening desert camp—structured with clear timings and comfortable transfers.",
    suitableFor: "Families, friends, and first-time international travellers.",
    itinerary: [
      {
        day: 1,
        title: "Arrival & Marina Dhow Cruise",
        description:
          "Airport reception and hotel check-in. Evening dinner cruise along Dubai Marina.",
      },
      {
        day: 2,
        title: "Old Dubai & Downtown Highlights",
        description:
          "Morning visit to Al Fahidi Historic District and Spice Souk; afternoon entry to Burj Khalifa (124th floor) and Dubai Fountain.",
      },
      {
        day: 3,
        title: "Desert Safari & Camp Dinner",
        description:
          "Free morning for shopping or rest. Afternoon 4x4 dune drive followed by a desert camp dinner under the stars.",
      },
      {
        day: 4,
        title: "Free Day or Optional Abu Dhabi Tour",
        description:
          "Keep the day open for Museum of the Future, Palm Jumeirah, or an optional day trip to Sheikh Zayed Grand Mosque.",
      },
      {
        day: 5,
        title: "Departure Transfer",
        description:
          "Breakfast at the hotel and private transfer to Dubai International Airport.",
      },
    ],
    inclusions: [
      "4 nights stay in a centrally located 4-star hotel with breakfast",
      "Return airport transfers on private basis",
      "Half-day city tour, Marina dhow cruise, and evening desert safari with dinner",
      "Burj Khalifa non-prime entry ticket",
    ],
    exclusions: [
      "International airfare and UAE tourist visa fees",
      "Tourism Dirham fee payable directly at hotel check-in",
      "Optional Abu Dhabi excursion and lunches",
    ],
    importantInfo: [
      "Passport must have at least 6 months validity from the date of return.",
      "Visa processing typically requires 4–5 working days prior to departure.",
    ],
  },
  {
    slug: "rajasthan-heritage-trail",
    name: "Forts & Lakes of Rajasthan",
    destinationSlug: "rajasthan",
    destinationName: "Rajasthan",
    places: "Jaipur · Jodhpur · Udaipur",
    duration: "8 Days / 7 Nights",
    durationDays: 8,
    startingPrice: 36500,
    priceDisplay: "From ₹36,500",
    priceCondition: "Per person on twin-sharing basis (excludes airfare)",
    travelStyle: "Adventure",
    featured: false,
    coverImage: "/images/packages/rajasthan-cover.jpg",
    coverImageAlt: "Sandstone fort and quiet courtyard in Rajasthan",
    gallery: [
      {
        src: "/images/gallery/rajasthan-lake.jpg",
        alt: "Evening view over Lake Pichola in Udaipur",
      },
    ],
    overview:
      "A classic overland journey through Rajasthan’s three signature cities, pairing guided fort walks with comfortable heritage stays.",
    suitableFor: "Culture lovers, families, and small groups.",
    itinerary: [
      {
        day: 1,
        title: "Arrive in Jaipur",
        description: "Station or airport pickup and evening visit to local bazaars.",
      },
      {
        day: 2,
        title: "Amber Fort & Jaipur City Palace",
        description: "Morning ascent to Amber Fort followed by Hawa Mahal and Jantar Mantar.",
      },
      {
        day: 3,
        title: "Drive to Jodhpur",
        description: "Overland drive to the Blue City with evening walk near the clock tower.",
      },
      {
        day: 4,
        title: "Mehrangarh Fort & Old Lanes",
        description: "Guided tour of Mehrangarh Fort and Jaswant Thada.",
      },
      {
        day: 5,
        title: "Jodhpur to Udaipur via Ranakpur",
        description: "Stop at the intricately carved Ranakpur Jain Temple en route to Udaipur.",
      },
      {
        day: 6,
        title: "Udaipur City Palace & Lake Pichola",
        description: "Explore City Palace and enjoy a sunset boat ride on Lake Pichola.",
      },
      {
        day: 7,
        title: "Craft Villages & Leisure",
        description: "Morning visit to Shilpgram craft village and free afternoon by Fateh Sagar.",
      },
      {
        day: 8,
        title: "Departure from Udaipur",
        description: "Transfer to Udaipur Airport or railway station.",
      },
    ],
    inclusions: [
      "7 nights accommodation in heritage/boutique hotels with breakfast",
      "Private air-conditioned vehicle throughout the tour",
      "Local licensed guides in Jaipur, Jodhpur, and Udaipur",
    ],
    exclusions: [
      "Flights or train tickets",
      "Monument entry fees and camera charges",
      "Lunches, dinners, and personal expenses",
    ],
    importantInfo: [
      "Summer months (April–June) can be very warm; October–March is recommended.",
    ],
  },
];

export const PUBLIC_PACKAGES: TravelPackage[] = PACKAGES;

export const SAMPLE_ENQUIRIES: EnquiryRecord[] = [
  {
    id: "ENQ-1042",
    customerName: "Ananya Nair",
    customerEmail: "ananya.nair@example.com",
    customerPhone: "+91 98450 11223",
    packageSlug: "kashmir-valley-escape",
    packageName: "A Slower Kind of Kashmir",
    travelDates: "14–19 May 2026",
    travellers: 4,
    notes: "Travelling with parents; prefer ground-floor rooms where possible.",
    status: "Quoted",
    createdAt: "2026-04-02",
  },
  {
    id: "ENQ-1043",
    customerName: "Rohan Mehta",
    customerEmail: "rohan.mehta@example.com",
    customerPhone: "+91 98201 44556",
    packageSlug: "alleppey-backwater-houseboat",
    packageName: "Alleppey Backwater Houseboat",
    travelDates: "10–16 Nov 2026",
    travellers: 2,
    notes: "Looking for a quiet private houseboat and Kumarakom stay.",
    status: "In Discussion",
    createdAt: "2026-04-08",
  },
  {
    id: "ENQ-1044",
    customerName: "Priya Menon",
    customerEmail: "priya.menon@example.com",
    customerPhone: "+91 99001 77889",
    packageSlug: "dubai-city-and-desert",
    packageName: "A Little More Dubai",
    travelDates: "20–24 Dec 2026",
    travellers: 3,
    notes: "Need UAE visa assistance included in the quote.",
    status: "New",
    createdAt: "2026-04-11",
  },
];

export const SAMPLE_BOOKINGS: BookingRecord[] = [
  {
    id: "BK-201",
    referenceCode: "WW-2026-089",
    customerName: "Ananya Nair",
    packageName: "A Slower Kind of Kashmir",
    departureDate: "14 May 2026",
    travellers: 4,
    totalGuidance: "₹1,14,000",
    paymentStatus: "Partial",
    bookingStatus: "Confirmed",
  },
  {
    id: "BK-202",
    referenceCode: "WW-2026-094",
    customerName: "Vikram Kulkarni",
    packageName: "Forts & Lakes of Rajasthan",
    departureDate: "05 Nov 2026",
    travellers: 2,
    totalGuidance: "₹73,000",
    paymentStatus: "Paid",
    bookingStatus: "Confirmed",
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((dest) => dest.slug === slug);
}

export function getPackageBySlug(slug: string): TravelPackage | undefined {
  return PACKAGES.find((pkg) => pkg.slug === slug);
}

export function getPackagesByDestination(destinationSlug: string): TravelPackage[] {
  return PACKAGES.filter((pkg) => pkg.destinationSlug === destinationSlug);
}
