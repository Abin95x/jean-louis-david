import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Request received | ${site.name} ${site.branch}`,
  description: "Your booking request has reached the salon.",
  robots: { index: false },
};

const textLink =
  "font-semibold text-paper underline decoration-latte decoration-1 underline-offset-[6px] hover:decoration-paper";

// Shown after a booking is saved. Never put the visitor's details in this page's URL.
export default function ThankYouPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center bg-ink px-5 text-center text-paper sm:px-8">
      <header className="py-8 sm:py-10">
        <Link href="/" aria-label={`${site.name} ${site.branch}, home`} className="inline-block">
          <Image src="/logo-white.png" alt="" width={960} height={260} loading="eager" className="h-11 w-auto sm:h-14" />
        </Link>
      </header>

      <main className="flex w-full flex-1 flex-col items-center justify-center py-10">
        <h1 className="font-display text-[clamp(3.5rem,11vw,8rem)] leading-none tracking-tight">Thank you</h1>
        <span aria-hidden="true" className="mt-8 h-px w-16 bg-latte/70 sm:mt-10" />
        <p className="mt-8 max-w-[24ch] text-balance font-display text-2xl leading-snug sm:mt-10 sm:text-3xl">
          We have received your booking request
        </p>
        <p className="mt-4 max-w-[46ch] text-pretty text-base leading-relaxed text-paper/75 sm:text-lg">
          Our team will contact you on the number you gave to confirm your slot. Your appointment is booked once
          we confirm it.
        </p>
        <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-latte px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-paper"
          >
            Go to home page
          </Link>
          <Link
            href="/#book"
            className="inline-flex items-center justify-center rounded-md border border-paper/60 px-7 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            Book another appointment
          </Link>
        </div>
        <ul className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm">
          <li>
            <Link href="/#services" className={textLink}>See services</Link>
          </li>
          <li>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
              Get directions<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </main>

      <footer className="pb-8 pt-4 text-sm leading-relaxed text-paper/75 sm:pb-10">
        Need to change something? Call{" "}
        <a href={site.phoneHref} className={`${textLink} whitespace-nowrap`}>{site.phoneDisplay}</a>
      </footer>
    </div>
  );
}
