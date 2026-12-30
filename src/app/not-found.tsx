import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Page not found | ${site.name} ${site.branch}`,
  description: "This page does not exist or has moved.",
};

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const textLink =
  "font-semibold text-paper underline decoration-latte decoration-1 underline-offset-[6px] hover:decoration-paper";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col overflow-hidden bg-ink text-paper">
      <header className={`${container} py-6 sm:py-8`}>
        <Link href="/" aria-label={`${site.name} ${site.branch}, home`} className="inline-block">
          <Image
            src="/logo-white.png"
            alt=""
            width={960}
            height={260}
            loading="eager"
            className="h-10 w-auto sm:h-12"
          />
        </Link>
      </header>

      <main
        className={`${container} grid flex-1 content-center gap-10 pb-16 pt-6 lg:grid-cols-2 lg:items-center lg:gap-16`}
      >
        {/* The number, snipped along one diagonal: two copies clipped on the same line, the lower one slipped along it. */}
        <div
          aria-hidden="true"
          className="relative ml-1.5 w-fit select-none sm:ml-3 lg:ml-0 font-display text-[clamp(8.5rem,42vw,20rem)] leading-none text-champagne lg:order-last lg:justify-self-end lg:text-[clamp(16rem,25vw,22rem)]"
        >
          <span className="block [clip-path:polygon(0_0,100%_0,100%_38%,0_62%)]">404</span>
          <span className="absolute inset-0 translate-x-[-4%] translate-y-[4%] [clip-path:polygon(0_62%,100%_38%,100%_100%,0_100%)]">
            404
          </span>
        </div>

        <div>
          <h1 className="max-w-[14ch] text-balance font-display text-[clamp(2.4rem,7vw,4.5rem)] leading-[1.03] tracking-tight">
            We can&rsquo;t find that page
          </h1>
          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-paper/75 sm:text-lg">
            The link may be old, or the address mistyped. You can still book an appointment or see our
            services from the home page.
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
              Book appointment
            </Link>
          </div>
          <p className="mt-8 text-sm leading-relaxed text-paper/75">
            <Link href="/#services" className={textLink}>
              See services
            </Link>{" "}
            or call{" "}
            <a href={site.phoneHref} className={`${textLink} whitespace-nowrap`}>
              {site.phoneDisplay}
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
