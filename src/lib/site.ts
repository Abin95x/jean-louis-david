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
  // Full Google Maps link to the salon's listing (by its place CID). Short maps.app.goo.gl links can time out.
  mapsUrl: "https://www.google.com/maps?cid=5613558695293218204",
  // Preview shown on the page; clicking it opens mapsUrl.
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Jean+Louis+David,+Aswini+Junction,+Patturaikkal+Road,+Thrissur&z=16&output=embed",
  hours: [
    { days: "Monday to Thursday", time: "10 AM – 9 PM" },
    { days: "Friday to Sunday", time: "10 AM – 9:30 PM" },
  ],
  // From the salon's Google Maps listing, checked 16 Dec 2026.
  rating: { value: "4.9", count: "3,167", source: "Google" },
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

// Client-supplied copy, received 29 Dec 2026. Keep the wording as sent.
export const serviceGroups: {
  title: string;
  tagline: string;
  icon: "scissors" | "sparkles";
  cta: string;
  items: { title: string; body: string }[];
}[] = [
  {
    title: "Hair",
    tagline: "Expertise. Elegance. Exceptional Hair.",
    icon: "scissors",
    cta: "Book Your Hair Experience",
    items: [
      {
        title: "Precision Haircuts & Signature Styling",
        body: "Expert cuts and personalised styling tailored to your look.",
      },
      {
        title: "Luxury Hair Colour & Creative Techniques",
        body: "Global colour, bespoke highlights, balayage and dimensional colour.",
      },
      {
        title: "Advanced Hair Transformation Treatments",
        body: "Keratin, Hair Botox, Collagen Treatment, Nanoplastia, silk smoothening and professional straightening treatments.",
      },
      {
        title: "Premium Hair Spa & Restorative Care",
        body: "Deep nourishment, scalp therapies and advanced hair repair rituals.",
      },
    ],
  },
  {
    title: "Beauty & Grooming",
    tagline: "Elegance. Expertise. Confidence.",
    icon: "sparkles",
    cta: "Book Your Beauty Appointment",
    items: [
      {
        title: "Advanced Facials & Personalised Skincare",
        body: "Professional facials, deep cleansing, D-Tan and customised skin treatments.",
      },
      {
        title: "Bridal, Occasion & Professional Makeup",
        body: "Flawless makeup artistry for weddings, engagements and special occasions.",
      },
      {
        title: "Luxury Hand & Foot Care",
        body: "Premium manicures, pedicures, nail extensions and creative nail art.",
      },
      {
        title: "Complete Grooming & Body Wellness",
        body: "Professional waxing, men's beard grooming, relaxing body spa treatments and reflexology.",
      },
    ],
  },
];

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

// Real Google Maps reviews, quoted as written (emoji dropped; text cut where Google truncates it).
// Checked 16 Dec 2026.
export const reviews = [
  {
    name: "Lathika Nair",
    text: "Had a wonderful experience at the salon! Special thanks to Waseem for the excellent service, professionalism and attention to detail. He was very friendly, patient and understood exactly what I wanted. Extremely happy with the results. Highly recommended!",
  },
  {
    name: "Poonam Khurana",
    text: "Excellent hair care by hair stylist Lakpa. Surakhsa did great eyebrows. And Ancy ensured everything went smoothly.",
  },
  {
    name: "Raha",
    text: "I got my lice treatment done by Keerthi and she was amazing! Even though I'm not fluent in Hindi, she was so friendly and made me feel comfortable. I also got my bangs cut by her, and they turned out amazing! I'd definitely recommend her to everyone.",
  },
  {
    name: "Haritha Chinju",
    text: "Had an amazing experience at Jean Louis David Salon! The pedicure was so relaxing, and the facial was excellent. The Suraksha staff were very professional, friendly, and attentive. Loved the overall service. Highly recommended",
  },
  {
    name: "Biju Jk",
    text: "Very happy with the service! The facial was refreshing and relaxing, and the pedicure was done with great care and attention to detail. Clean atmosphere, friendly staff, and excellent service. Definitely visiting again!",
  },
];

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
