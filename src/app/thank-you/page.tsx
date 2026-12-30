import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Request received | ${site.name} ${site.branch}`,
  description: "Your booking request has reached the salon.",
  robots: { index: false },
};

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const textLink =
  "font-semibold text-paper underline decoration-latte decoration-1 underline-offset-[6px] hover:decoration-paper";

// Shown after a booking is saved. Never put the visitor's details in this page's URL.
export default function ThankYouPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-ink text-paper lg:grid lg:grid-cols-[1.15fr_0.85fr]">
      <div className="flex flex-col lg:min-h-dvh">
        <header className={`${container} py-6 sm:py-8`}>
          <Link href="/" aria-label={`${site.name} ${site.branch}, home`} className="inline-block">
            <Image src="/logo-white.png" alt="" width={960} height={260} loading="eager" className="h-10 w-auto sm:h-12" />
          </Link>
        </header>

        <main className={`${container} flex flex-1 flex-col justify-center pb-10 pt-6 lg:pb-24`}>
          <h1 className="max-w-[14ch] font-display text-[clamp(2.5rem,7vw,5rem)] leading-[1.03] tracking-tight">
            Thank you, we have your request
          </h1>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-paper/75 sm:text-lg">
            Our team will contact you on the number you gave to confirm your slot. Your appointment is booked
            once we confirm it.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md bg-latte px-5 py-3 text-base font-semibold text-ink transition-colors hover:bg-paper"
            >
              Go to home page
            </Link>
            <Link
              href="/#book"
              className="inline-flex items-center justify-center rounded-md border border-paper/60 px-5 py-3 text-base font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              Book another appointment
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-4 text-sm">
            <li>
              <Link href="/#services" className={textLink}>See services</Link>
            </li>
            <li>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                Get directions<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <p className="mt-8 text-sm leading-relaxed text-paper/75">
            Need to change something? Call{" "}
            <a href={site.phoneHref} className={`${textLink} whitespace-nowrap`}>{site.phoneDisplay}</a>
          </p>
        </main>
      </div>

      <div className="relative hidden lg:block">
        <Image
          src="/banner-salon-interior.jpg"
          alt="The reception desk at Jean Louis David Thrissur, with the illuminated logo on the wall"
          fill
          sizes="180vh"
          className="object-cover object-[88%_0%]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-ink via-ink/20 via-40% to-ink/20" />
      </div>
    </div>
  );
}
