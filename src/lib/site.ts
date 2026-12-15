// Everything the salon may need to change lives here.
// TODO before launch: confirm every item marked "verify".

export const site = {
  name: "Jean Louis David",
  branch: "Thrissur",
  url: "https://jeanlouisdavidthrissur.com", // TODO: real domain
  phoneDisplay: "+91 74777 79993",
  phoneHref: "tel:+917477779993",
  whatsappNumber: "917477779993", // digits only, with country code
  address: {
    line1: "Aswini Junction, Patturaikkal Road",
    city: "Thrissur",
    region: "Kerala",
    country: "IN",
  },
  mapsUrl: "https://maps.app.goo.gl/F4dpeww7RJGuXSTT8",
  // Preview shown on the page; clicking it opens mapsUrl.
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Jean+Louis+David,+Aswini+Junction,+Patturaikkal+Road,+Thrissur&z=16&output=embed",
  hours: [
    { days: "Monday to Thursday", time: "10 AM – 9 PM" },
    { days: "Friday to Sunday", time: "10 AM – 9:30 PM" },
  ],
  rating: { value: "4.0", count: 181 }, // verify source and figure
} as const;

export const serviceOptions = [
  "Haircut & Styling",
  "Hair Colour",
  "Keratin / Smoothening",
  "Hair Spa",
  "Facial & Skincare",
  "Bridal / Party Makeup",
  "Nails",
  "Other",
] as const;

export const trust = [
  // verify: the content doc asks to swap "Paris heritage" for a confirmed fact
  { title: "Paris heritage", body: "Part of the international Jean Louis David salon brand" },
  { title: "Senior stylists", body: "Experienced team of top stylists and beauticians" },
  { title: "Unisex salon", body: "Hair, skin, nails and grooming for all ages" },
  { title: "Easy to find", body: "Aswini Junction, Patturaikkal Rd, Thrissur" },
];

export const serviceGroups: { title: string; icon: "scissors" | "sparkles"; items: string[] }[] = [
  {
    title: "Hair",
    icon: "scissors",
    items: [
      "Precision haircuts and styling",
      "Global colour, highlights and balayage",
      "Keratin and silk straightening treatments",
      "Hair spa and repair treatments",
    ],
  },
  {
    title: "Beauty & grooming",
    icon: "sparkles",
    items: [
      "Facials, D-Tan and skincare treatments",
      "Makeup for weddings and parties",
      "Manicure, pedicure and nail art",
      "Waxing, beard grooming and reflexology",
    ],
  },
];

// verify: price and package are still current
export const offer = {
  title: "Hair Cut & Fusio-Dose package",
  price: "₹3,333",
  note: "A precision cut with a Fusio-Dose treatment matched to your hair.",
};

export const reasons = [
  { title: "Senior stylists", body: "Skilled professionals who listen first and then style." },
  { title: "Quality products", body: "Professional-grade products and current techniques." },
  { title: "Complete salon", body: "Hair, skin, nails and makeup under one roof." },
  { title: "Convenient hours", body: "Open daily, 10 AM to 9 PM (9:30 PM Friday to Sunday)." },
];

export const steps = [
  { title: "Book", body: "Fill in the form or message us on WhatsApp." },
  { title: "Consult", body: "Your stylist recommends the right look or treatment." },
  { title: "Transform", body: "Enjoy the service and leave with aftercare tips." },
];

// Real reviews only, used with permission. Add more from Google reviews.
export const reviews = [
  { name: "Mary", text: "The service was excellent, and the staff took care to match my needs." },
  {
    name: "Sneha",
    text: "An amazing experience. Wasim gave such a good service and I'm happy and satisfied.",
  },
];

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
