import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";
import { CardScroller } from "@/components/CardScroller";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import {
  reasons,
  reviews,
  serviceGroups,
  site,
  steps,
  trust,
  whatsappLink,
} from "@/lib/site";

const waGeneral = whatsappLink("Hello Jean Louis David Thrissur, I'd like to book an appointment.");

const intro = {
  place: "Aswini Junction, Thrissur",
  lead: "Expert stylists, premium products and a Paris-inspired experience at Aswini Junction.",
  action: "Book your slot today.",
};

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const btnPrimary =
  "inline-flex items-center justify-center rounded-md bg-latte px-5 py-3 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper";
const btnLight =
  "inline-flex items-center justify-center rounded-md border border-paper/60 px-5 py-3 text-base font-semibold text-paper transition-colors hover:bg-paper hover:text-ink";

function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/logo-white.png" : "/logo-black.png"}
      alt="Jean Louis David, Make a difference"
      width={960}
      height={260}
      loading={light ? "lazy" : "eager"}
      className={`w-auto ${className}`}
    />
  );
}

function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.9.92-2.99-.2-.31a8.2 8.2 0 1 1 6.83 3.73Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.07a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3c-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.2 3.7 1.56.68 2.17.73 2.95.62.47-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  );
}

function ServiceIcon({ name, className = "size-6" }: { name: "scissors" | "sparkles"; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "scissors" ? (
        <>
          <circle cx="6" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M8.12 8.12 12 12" />
          <path d="M20 4 8.12 15.88" />
          <path d="M14.8 14.8 20 20" />
        </>
      ) : (
        <>
          <path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z" />
          <path d="M20 3v4" />
          <path d="M22 5h-4" />
        </>
      )}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className={`${container} flex h-16 items-center justify-between gap-4 sm:h-18`}>
          <a href="#top" aria-label="Jean Louis David Thrissur, home">
            <Logo className="h-9 sm:h-11" />
          </a>
          <nav aria-label="Main" className="flex shrink-0 items-center gap-6">
            <a href="#services" className="hidden text-sm font-medium text-stone hover:text-ink md:inline">Services</a>
            <a href="#reviews" className="hidden text-sm font-medium text-stone hover:text-ink md:inline">Reviews</a>
            <a href="#visit" className="hidden text-sm font-medium text-stone hover:text-ink md:inline">Visit us</a>
            <a href="#book" className={`${btnPrimary} px-4 py-2 text-sm sm:py-2.5`}>
              Book<span className="hidden sm:inline">&nbsp;appointment</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Salon photo banner. Phones: cropped so the lit reception sign sits on the right, headline in the narrow
            column to its left, intro lower left.
            Larger screens: headline centred over the dimmed photo, cropped from the bottom so both signs stay in view. */}
        <div className="relative bg-ink text-paper max-sm:min-h-[62svh]">
          <Image
            src="/banner-salon-interior.jpg"
            alt="Inside Jean Louis David Thrissur: the nail bar and the reception desk with the illuminated logo"
            width={2560}
            height={1441}
            sizes="(max-width: 639px) 110vh, 100vw"
            loading="eager"
            fetchPriority="high"
            className="w-full object-cover max-sm:absolute max-sm:inset-0 max-sm:h-full max-sm:object-[74%_0%] sm:h-auto sm:object-top sm:max-h-[calc(100svh-4.5rem-1px)] lg:h-[calc(100svh-4.5rem-1px)]"
          />
          {/* Fades the bottom of the photo into the espresso section below. */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-b from-transparent to-ink" />
          <div className="relative min-h-[inherit] px-5 pb-10 pt-[16svh] max-sm:bg-linear-to-r max-sm:from-ink/85 max-sm:via-ink/70 max-sm:to-ink/30 sm:absolute sm:inset-0 sm:min-h-0 sm:flex sm:items-center sm:justify-center sm:bg-ink/65 sm:py-0">
            <h1 className="font-display text-[clamp(1.6rem,8.8vw,3.25rem)] max-sm:whitespace-nowrap leading-[1.04] sm:max-w-[14ch] sm:leading-[1.02] tracking-tight sm:text-center sm:text-[clamp(3.5rem,7.5vw,8rem)]">
              {/* Three fixed lines on phones, so the text stays clear of the sign. */}
              Looking for <br className="sm:hidden" />
              the best salon <br className="sm:hidden" />
              in Thrissur?
            </h1>
            <div className="mt-[5.5svh] max-w-[15rem] sm:hidden">
              <p className="text-sm text-champagne">{intro.place}</p>
              <p className="mt-1.5 text-balance text-sm leading-relaxed text-paper/90">
                {intro.lead} {intro.action}
              </p>
            </div>
          </div>
        </div>

        {/* Introduction with booking form */}
        <section className="relative overflow-hidden bg-ink text-paper">
          <div className={`${container} relative grid grid-cols-1 gap-10 pb-12 pt-6 sm:gap-12 sm:py-16 lg:min-h-[calc(100svh-4.5rem-1px)] lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:py-12`}>
            <div>
              {/* On phones this copy sits under the headline in the banner. */}
              <div className="hidden sm:block">
                <p className="text-sm text-champagne">{intro.place}</p>
                <h2 className="mt-5 max-w-[22ch] text-pretty font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.08] tracking-tight">
                  {intro.lead}
                </h2>
                <p className="mt-7 text-lg leading-relaxed text-paper/75">{intro.action}</p>
              </div>
              <div className="flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
                <a href={site.phoneHref} className={btnLight}>Call {site.phoneDisplay}</a>
              </div>
              <p className="mt-6 text-sm text-paper/60 sm:mt-8">
                Open daily, 10 AM to 9 PM. Until 9:30 PM Friday to Sunday.
              </p>
            </div>
            <div id="book" className="scroll-mt-20 sm:scroll-mt-24">
              <BookingForm />
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section aria-label="Why clients trust us" className="bg-sand">
          <ul className={`${container} grid grid-cols-2 lg:grid-cols-4`}>
            {trust.map((t, i) => (
              <li
                key={t.title}
                className={`py-6 pr-3 sm:py-9 sm:pr-4 ${i % 2 === 1 ? "pl-4 sm:pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-sand-deep lg:pl-6" : ""} ${i % 2 === 1 ? "border-l border-sand-deep" : ""}`}
              >
                <p className="font-display text-lg leading-tight text-ink sm:text-2xl">{t.title}</p>
                <p className="mt-1.5 text-sm leading-snug text-stone">{t.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section id="services" className="py-14 sm:py-20 lg:py-28">
          <div className={container}>
            <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
              <div>
                <p className="text-sm font-semibold text-stone">Our signature services</p>
                <h2 className="mt-3 max-w-[16ch] font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight">
                  Expert care for hair, skin and style
                </h2>
              </div>
              <div className="lg:border-l lg:border-line lg:pb-2 lg:pl-10">
                <p className="max-w-[46ch] text-base leading-relaxed text-stone sm:text-lg">
                  Every visit starts with a consultation, so the result suits your hair, face and lifestyle.
                </p>
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-stone underline-offset-4 hover:underline"
                >
                  <WhatsAppIcon className="size-5" /> Not sure what to book? Ask a stylist
                </a>
              </div>
            </div>

            <CardScroller>
              {serviceGroups.map((g) => (
                <div key={g.title} className="flex w-[85%] shrink-0 snap-start flex-col rounded-lg bg-card p-6 sm:w-[70%] sm:p-8 md:w-auto">
                  <div className="flex items-center gap-4 border-b border-sand-deep pb-5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-champagne">
                      <ServiceIcon name={g.icon} />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl leading-tight sm:text-[1.75rem]">{g.title}</h3>
                      <p className="mt-0.5 text-sm text-stone">{g.tagline}</p>
                    </div>
                  </div>
                  <ol className="flex-1">
                    {g.items.map((item, i) => (
                      <li key={item.title} className="flex gap-4 border-b border-line py-4">
                        <span aria-hidden="true" className="w-4 shrink-0 font-display text-lg leading-snug text-stone">
                          {i + 1}
                        </span>
                        <div>
                          <h4 className="text-base font-semibold leading-snug">{item.title}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-stone">{item.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <a
                    href="#book"
                    className="mt-6 self-start text-sm font-semibold text-ink underline decoration-latte decoration-1 underline-offset-[6px] hover:decoration-ink"
                  >
                    {g.cta}
                  </a>
                </div>
              ))}
            </CardScroller>
          </div>
        </section>

        {/* Why choose us */}
        <section className="border-y border-line bg-card py-14 sm:py-20 lg:py-24">
          <div className={container}>
            <h2 className="max-w-xl font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight">
              Why clients choose us
            </h2>
            <div className="mt-8 grid gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
              {reasons.map((r) => (
                <div key={r.title}>
                  <h3 className="font-display text-xl sm:text-2xl">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-stone">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-14 sm:py-20 lg:py-28">
          <div className={container}>
            <h2 className="max-w-xl font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight">
              How it works
            </h2>
            <ol className="mt-6 grid gap-5 sm:mt-12 sm:gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.25rem_1fr] border-t border-ink pt-4 sm:block sm:pt-6">
                  <span className="row-span-2 font-display text-4xl leading-none text-stone sm:text-7xl" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-xl leading-tight sm:mt-5 sm:text-3xl">{s.title}</h3>
                  <p className="mt-1 max-w-[34ch] text-[15px] leading-relaxed text-stone sm:mt-2 sm:text-base">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="bg-sand py-14 sm:py-20 lg:py-28">
          <div className={`${container} grid gap-10 sm:gap-14 lg:grid-cols-[0.8fr_1.2fr]`}>
            <div>
              <p className="text-sm font-semibold text-stone">Client reviews</p>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight text-ink">
                What our clients say
              </h2>
              <p className="mt-6 flex items-baseline gap-3 text-ink sm:mt-8">
                <span className="font-display text-6xl sm:text-7xl">{site.rating.value}</span>
                <span className="text-stone">
                  out of 5 from {site.rating.count} {site.rating.source} reviews
                </span>
              </p>
            </div>
            <ReviewCarousel reviews={reviews} />
          </div>
        </section>

        {/* Closing call to action */}
        <section className="bg-ink py-16 text-paper sm:py-24 lg:py-32">
          <div className={`${container} flex flex-col items-center text-center`}>
            <h2 className="max-w-[18ch] font-display text-[clamp(2.25rem,7vw,5rem)] leading-[1.03] tracking-tight">
              Your chair is ready at Aswini Junction
            </h2>
            <span aria-hidden="true" className="mt-7 h-px w-16 bg-latte/70 sm:mt-9" />
            <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-paper/75 sm:mt-9 sm:text-lg">
              Pick a service and a time that suits you. Our team will contact you to confirm your slot.
            </p>
            <div className="mt-9 flex w-full flex-col gap-3 sm:mt-11 sm:w-auto sm:flex-row">
              <a href="#book" className="inline-flex items-center justify-center rounded-md bg-latte px-7 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-paper">
                Book appointment
              </a>
            </div>
            <p className="mt-8 text-sm text-paper/60">
              Open daily, 10 AM to 9 PM. Until 9:30 PM Friday to Sunday.
            </p>
          </div>
        </section>
      </main>

      <footer id="visit" className="border-t border-latte/25 bg-ink pb-[calc(6rem+env(safe-area-inset-bottom))] pt-14 text-paper sm:pt-16 md:pb-12">
        <div className={`${container} grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:gap-12`}>
          <div className="col-span-2 md:col-span-1">
            <Logo light className="h-12" />
            <p className="mt-5 max-w-[32ch] text-sm leading-relaxed text-paper/65">
              Hair, skin, nails and makeup for everyone, in a Paris-inspired salon.
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-sm font-semibold text-champagne">Visit</h2>
            <address className="mt-3 text-sm not-italic leading-relaxed text-paper/80">
              {site.address.line1}
              <br />
              {site.address.city}, {site.address.region}
            </address>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-paper underline underline-offset-4 hover:text-champagne">
              Get directions
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-champagne">Hours</h2>
            <dl className="mt-3 space-y-2 text-sm text-paper/80">
              {site.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd className="text-paper">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-champagne">Contact</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href={site.phoneHref} className="text-paper/80 hover:text-paper">{site.phoneDisplay}</a></li>
            </ul>
          </div>
        </div>
        <div className={`${container} mt-12 sm:mt-14`}>
          <div className="relative h-56 overflow-hidden rounded-lg bg-espresso-soft sm:h-72">
            <iframe
              src={site.mapsEmbedUrl}
              title={`Map showing ${site.name} ${site.branch}, ${site.address.line1}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              tabIndex={-1}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 size-full border-0"
            />
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute inset-0 flex items-end p-4 sm:p-5"
            >
              <span className="inline-flex items-center gap-2 rounded-md bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-lg transition-colors group-hover:bg-sand">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 text-stone" fill="currentColor">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </svg>
                Open in Google Maps
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </a>
          </div>
        </div>
        <div className={`${container} mt-12 flex flex-wrap justify-between gap-x-6 gap-y-3 text-xs sm:mt-14`}>
          <p className="text-paper/45">
            © {site.name} {site.branch}. All rights reserved.
          </p>
          <Link href="/privacy" className="text-paper/80 underline underline-offset-4 hover:text-paper">
            Privacy policy
          </Link>
        </div>
      </footer>

      {/* Mobile action bar */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <a href={site.phoneHref} className="flex items-center justify-center py-4 text-center text-sm font-semibold text-ink">Call</a>
        <a href="#book" className="flex items-center justify-center bg-latte py-4 text-center text-sm font-semibold text-ink">Book</a>
      </nav>
    </>
  );
}
