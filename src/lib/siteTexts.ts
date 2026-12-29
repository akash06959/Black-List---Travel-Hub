export interface SiteTextFieldDef {
  key: string;
  label: string;
  defaultValue: string;
  multiline?: boolean;
}

export interface SiteTextGroupDef {
  id: string;
  label: string;
  description: string;
  fields: SiteTextFieldDef[];
}

export const SITE_TEXT_GROUPS: SiteTextGroupDef[] = [
  {
    id: "home-sections",
    label: "Home · Section headings",
    description:
      "Eyebrows, headings, and intro text for the homepage sections below the hero.",
    fields: [
      { key: "home.destinations.eyebrow", label: "Destinations — eyebrow", defaultValue: "Destinations" },
      { key: "home.destinations.title", label: "Destinations — heading", defaultValue: "The South, seen differently" },
      {
        key: "home.destinations.description",
        label: "Destinations — intro",
        defaultValue:
          "Considered stays, quieter routes, and enough time to experience each place properly.",
        multiline: true,
      },
      { key: "home.packages.eyebrow", label: "Packages — eyebrow", defaultValue: "Signature journeys" },
      { key: "home.packages.title", label: "Packages — heading", defaultValue: "Private routes, planned end to end" },
      {
        key: "home.packages.description",
        label: "Packages — intro",
        defaultValue:
          "Start with a strong itinerary, then refine the stay, pace, and transport around you.",
        multiline: true,
      },
      {
        key: "home.packages.note",
        label: "Packages — note below grid",
        defaultValue:
          "Sample package names and starting prices are shown for preview. Confirm availability and final pricing with our team before booking.",
        multiline: true,
      },
      { key: "home.vehicles.eyebrow", label: "Vehicles — eyebrow", defaultValue: "Our vehicles" },
      { key: "home.vehicles.title", label: "Vehicles — heading", defaultValue: "Pickup & drop available across Kerala" },
      {
        key: "home.vehicles.description",
        label: "Vehicles — intro",
        defaultValue:
          "From a 5-seater car to a 17-seat Traveller or Urbania, for airport transfers and multi-day routes.",
        multiline: true,
      },
      { key: "home.why.eyebrow", label: "Why us — eyebrow", defaultValue: "Why travel with us" },
      {
        key: "home.why.title",
        label: "Why us — heading",
        defaultValue: "Straightforward planning from first message to return",
      },
      { key: "home.styles.eyebrow", label: "Travel styles — eyebrow", defaultValue: "Travel styles" },
      { key: "home.styles.title", label: "Travel styles — heading", defaultValue: "Browse by the kind of trip you want" },
      {
        key: "home.styles.description",
        label: "Travel styles — intro",
        defaultValue: "Filter packages by pace and group type.",
        multiline: true,
      },
      { key: "home.booking.eyebrow", label: "Booking panel — eyebrow", defaultValue: "Book your trip" },
      { key: "home.booking.title", label: "Booking panel — heading", defaultValue: "Send a booking request" },
      {
        key: "home.booking.description",
        label: "Booking panel — intro",
        defaultValue:
          "Choose a tour, share your travel date and group size, and we will confirm availability and vehicle options with you.",
        multiline: true,
      },
    ],
  },
  {
    id: "about",
    label: "About page",
    description: "Text for the About page hero, service approach, and contact headings.",
    fields: [
      { key: "about.hero.eyebrow", label: "Hero — eyebrow", defaultValue: "About Black List Travel Hub" },
      {
        key: "about.hero.heading",
        label: "Hero — heading",
        defaultValue: "Practical trip planning, handled by real people.",
      },
      {
        key: "about.hero.description",
        label: "Hero — intro",
        defaultValue:
          "Based around Kerala and Tamil Nadu, we create private, well-paced journeys for families, couples, and groups—with clear planning and one dedicated trip curator.",
        multiline: true,
      },
      { key: "about.approach.eyebrow", label: "Approach — eyebrow", defaultValue: "How we work" },
      { key: "about.approach.heading", label: "Approach — heading", defaultValue: "Our service approach" },
      { key: "about.contact.heading", label: "Contact — heading", defaultValue: "Office & contact details" },
    ],
  },
  {
    id: "packages",
    label: "Packages page",
    description: "Header text at the top of the Packages page.",
    fields: [
      { key: "packages.header.eyebrow", label: "Eyebrow", defaultValue: "Packages" },
      { key: "packages.header.title", label: "Heading", defaultValue: "Compare Kerala journeys" },
      {
        key: "packages.header.description",
        label: "Intro",
        defaultValue:
          "Every journey includes a considered route, clear inclusions, handpicked stays, and tailored pricing.",
        multiline: true,
      },
    ],
  },
  {
    id: "destinations",
    label: "Destinations page",
    description: "Header text at the top of the Destinations page.",
    fields: [
      { key: "destinations.header.eyebrow", label: "Eyebrow", defaultValue: "Destinations" },
      { key: "destinations.header.title", label: "Heading", defaultValue: "Where would you like to go?" },
      {
        key: "destinations.header.description",
        label: "Intro",
        defaultValue:
          "Select a destination to see seasonal guidance, highlights, and available packages.",
        multiline: true,
      },
    ],
  },
  {
    id: "contact",
    label: "Contact page",
    description: "Header and card text on the Contact page.",
    fields: [
      { key: "contact.header.eyebrow", label: "Header — eyebrow", defaultValue: "Contact" },
      { key: "contact.header.title", label: "Header — heading", defaultValue: "Talk to our travel team" },
      {
        key: "contact.header.description",
        label: "Header — intro",
        defaultValue:
          "Reach out on WhatsApp for quick trip discussions, or send us a message below. A dedicated trip curator responds within one business day.",
        multiline: true,
      },
      { key: "contact.whatsapp.eyebrow", label: "WhatsApp card — eyebrow", defaultValue: "Fastest reply" },
      { key: "contact.whatsapp.title", label: "WhatsApp card — heading", defaultValue: "Direct WhatsApp" },
      {
        key: "contact.whatsapp.description",
        label: "WhatsApp card — text",
        defaultValue:
          "The fastest way to discuss destinations, dates, or package customisations.",
        multiline: true,
      },
      { key: "contact.details.title", label: "Agency details — heading", defaultValue: "Agency details" },
      { key: "contact.form.title", label: "Enquiry form — heading", defaultValue: "Send an enquiry" },
    ],
  },
  {
    id: "footer",
    label: "Footer",
    description: "Text shown in the site footer on every page.",
    fields: [
      { key: "footer.eyebrow", label: "Footer — eyebrow", defaultValue: "Black List Travel Hub" },
      {
        key: "footer.heading",
        label: "Footer — heading",
        defaultValue: "Your travel is our responsibility.",
      },
      { key: "footer.cta", label: "Footer — CTA link label", defaultValue: "Plan your journey" },
      {
        key: "footer.description",
        label: "Footer — description",
        defaultValue:
          "Private, well-paced journeys across Kerala and Tamil Nadu, planned by a dedicated trip curator.",
        multiline: true,
      },
    ],
  },
];

export const SITE_TEXT_DEFAULTS: Record<string, string> = Object.fromEntries(
  SITE_TEXT_GROUPS.flatMap((group) =>
    group.fields.map((field) => [field.key, field.defaultValue])
  )
);

export function findSiteTextGroup(id: string): SiteTextGroupDef | undefined {
  return SITE_TEXT_GROUPS.find((group) => group.id === id);
}
