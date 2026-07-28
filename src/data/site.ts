// All business identity, contact and SEO details for the site live here.
// Fictional demonstration business — details kept internally consistent.

export const site = {
  name: "The Tidy Home Co.",
  fullName: "The Tidy Home Co.",
  tagline: "A properly clean home, every single week.",
  established: 2019,
  // Ofcom numbers reserved for fictional/demo use.
  phoneDisplay: "07700 900825",
  phoneHref: "tel:+447700900825",
  email: "hello@tidyhomeco.co.uk",
  areas: ["Batley", "Dewsbury", "Heckmondwike", "Birstall", "Mirfield", "Cleckheaton", "Ossett"],
  // Web3Forms: paste a real access key to make the enquiry form deliver.
  web3formsKey: "YOUR-WEB3FORMS-KEY",
  hours: [
    { day: "Monday – Friday", time: "8:00am – 6:00pm" },
    { day: "Saturday", time: "9:00am – 4:00pm" },
    { day: "Sunday", time: "Closed" },
  ],
  seo: {
    title: "The Tidy Home Co. | Domestic Cleaners in Batley & Dewsbury — Instant Online Quote",
    description:
      "Regular home cleaning across Batley, Dewsbury and Heckmondwike. DBS-checked, insured cleaners, supplies included. Get an instant quote and pick your regular slot online.",
  },
} as const;

// The "every visit" checklist vs deep-clean extras.
export const everyVisit = [
  "Kitchen: sides, hob, sink, cupboard fronts, floor",
  "Bathrooms: toilet, bath/shower, tiles, mirror, floor",
  "All rooms: dust, tidy, hoover and mop throughout",
  "Bins emptied, beds made, quick declutter",
  "Our own products & equipment — nothing for you to buy",
  "Same cleaner every visit, DBS-checked & insured",
] as const;

export const deepExtras = [
  "Inside the oven, fridge and windows",
  "Limescale treatment & grout brightening",
  "Skirting boards, doors, light switches wiped",
  "Under-furniture hoovering & cobweb sweep",
  "Perfect for end-of-tenancy or a fresh start",
  "Add to any visit, or book as a one-off",
] as const;

// Customer reviews. Fictional, for demonstration.
export const reviews = [
  {
    name: "Rachel D.",
    location: "Batley",
    text: "Same lovely cleaner every Tuesday, house smells amazing when I get home from work. The online slot picker made it stupidly easy to set up.",
  },
  {
    name: "Imran K.",
    location: "Dewsbury",
    text: "Got a price on their site in about ten seconds, booked a fortnightly slot the same day. No haggling, no waiting for a callback. Brilliant.",
  },
  {
    name: "Sophie T.",
    location: "Mirfield",
    text: "Booked the deep clean before my in-laws visited. The oven looks new. Worth every penny and they brought everything with them.",
  },
  {
    name: "Geoff H.",
    location: "Heckmondwike",
    text: "Reliable, friendly and properly insured — and if we ever need to skip a week it's one text. Can't fault them.",
  },
] as const;
