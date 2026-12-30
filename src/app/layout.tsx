import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Montserrat } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// Montserrat stands in for Gotham (licensed). To switch to real Gotham later,
// load the licensed files with next/font/local using the same variable name.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

// Headings: a Didone serif that echoes the Jean Louis David wordmark.
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Jean Louis David Thrissur | Hair & Beauty Salon at Aswini Junction",
  description:
    "Expert stylists, premium products and a Paris-inspired salon experience at Aswini Junction, Thrissur. Haircuts, colour, keratin, skincare, makeup and nails. Book your slot today.",
  openGraph: {
    title: "Jean Louis David Thrissur",
    description: "Paris-inspired hair and beauty salon at Aswini Junction, Thrissur.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3b2e24",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: `${site.name} ${site.branch}`,
  telephone: site.phoneHref.replace("tel:", ""),
  url: site.url,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  openingHours: ["Mo-Th 10:00-21:00", "Fr-Su 10:00-21:30"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: page changes jump to the top at once; only in-page links scroll smoothly.
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${bodoni.variable} antialiased`}
    >
      <body className="min-h-dvh">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
