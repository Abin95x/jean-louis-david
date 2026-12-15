import { BookingForm } from "@/components/BookingForm";
import {
  offer,
  reasons,
  reviews,
  serviceGroups,
  site,
  steps,
  trust,
  whatsappLink,
} from "@/lib/site";

const waGeneral = whatsappLink("Hello Jean Louis David Thrissur, I'd like to book an appointment.");

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const btnPrimary =
  "inline-flex items-center justify-center rounded-md bg-rose px-5 py-3 text-base font-semibold text-paper transition-colors hover:bg-plum";
const btnLight =
  "inline-flex items-center justify-center rounded-md border border-blush/40 px-5 py-3 text-base font-semibold text-blush transition-colors hover:bg-blush hover:text-plum";

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col whitespace-nowrap leading-none">
      <span className={`font-display text-lg tracking-tight sm:text-2xl ${light ? "text-paper" : "text-ink"}`}>
        Jean Louis David
      </span>
      <span className={`mt-1 text-[11px] sm:text-xs ${light ? "text-blush" : "text-stone"}`}>Paris, in Thrissur</span>
    </span>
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
            <Wordmark />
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
        {/* Hero with booking form */}
        <section className="relative overflow-hidden bg-plum text-paper">
          <div className={`${container} relative grid gap-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:py-24`}>
            <div>
              <p className="text-sm text-blush">Aswini Junction, Thrissur</p>
              <h1 className="mt-4 max-w-[14ch] font-display text-[clamp(2.4rem,9vw,5.75rem)] sm:mt-5 leading-[1.02] tracking-tight">
                Looking for the best salon in Thrissur?
              </h1>
              <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-blush/90 sm:mt-7 sm:text-lg">
                Expert stylists, premium products and a Paris-inspired experience at Aswini Junction.
                Book your slot today.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
                <a href={waGeneral} target="_blank" rel="noopener noreferrer" className={`${btnLight} gap-2`}>
                  <WhatsAppIcon /> Message us on WhatsApp
                </a>
                <a href={site.phoneHref} className={btnLight}>Call {site.phoneDisplay}</a>
              </div>
              <p className="mt-6 text-sm text-blush/80 sm:mt-8">
                Open daily, 10 AM to 9 PM. Until 9:30 PM Friday to Sunday.
              </p>
            </div>
            <div id="book" className="scroll-mt-20 sm:scroll-mt-24">
              <BookingForm />
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section aria-label="Why clients trust us" className="bg-blush">
          <ul className={`${container} grid grid-cols-2 lg:grid-cols-4`}>
            {trust.map((t, i) => (
              <li
                key={t.title}
                className={`py-6 pr-3 sm:py-9 sm:pr-4 ${i % 2 === 1 ? "pl-4 sm:pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-blush-deep lg:pl-6" : ""} ${i % 2 === 1 ? "border-l border-blush-deep" : ""}`}
              >
                <p className="font-display text-lg leading-tight text-plum sm:text-2xl">{t.title}</p>
                <p className="mt-1.5 text-sm leading-snug text-plum-soft">{t.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section id="services" className="py-14 sm:py-20 lg:py-28">
          <div className={container}>
            <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
              <div>
                <p className="text-sm font-semibold text-rose">Our signature services</p>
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
                  className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-rose underline-offset-4 hover:underline"
                >
                  <WhatsAppIcon className="size-5" /> Not sure what to book? Ask a stylist
                </a>
              </div>
            </div>

            <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.9fr] lg:gap-6">
              {serviceGroups.map((g) => (
                <div key={g.title} className="flex flex-col rounded-lg bg-[#faf5f3] p-6 sm:p-8">
                  <div className="flex items-center gap-4 border-b border-blush-deep pb-5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-plum text-blush">
                      <ServiceIcon name={g.icon} />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl leading-tight sm:text-[1.75rem]">{g.title}</h3>
                      <p className="mt-0.5 text-sm text-stone">{g.items.length} services</p>
                    </div>
                  </div>
                  <ul className="flex-1">
                    {g.items.map((item) => (
                      <li key={item} className="border-b border-line py-4 text-base leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#book"
                    className="mt-6 self-start text-sm font-semibold text-plum underline decoration-blush-deep decoration-2 underline-offset-4 hover:decoration-rose"
                  >
                    Book a {g.title === "Hair" ? "hair" : "beauty"} appointment
                  </a>
                </div>
              ))}

              <aside className="flex flex-col justify-between rounded-lg bg-plum p-6 text-paper sm:p-8 md:col-span-2 lg:col-span-1">
                <div>
                  <p className="text-sm text-blush">Featured offer</p>
                  <h3 className="mt-3 font-display text-2xl leading-tight sm:text-3xl">{offer.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-blush/85">{offer.note}</p>
                </div>
                <div className="mt-8 sm:mt-10">
                  <p className="font-display text-5xl sm:text-6xl">{offer.price}</p>
                  <a href="#book" className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-blush px-5 py-3 text-base font-semibold text-plum transition-colors hover:bg-paper">
                    Book this package
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section className="border-y border-line bg-[#faf5f3] py-14 sm:py-20 lg:py-24">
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
            <ol className="mt-8 grid gap-8 sm:mt-12 sm:gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-ink pt-5 sm:pt-6">
                  <span className="font-display text-5xl leading-none text-rose sm:text-7xl" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl sm:mt-5 sm:text-3xl">{s.title}</h3>
                  <p className="mt-2 max-w-[34ch] leading-relaxed text-stone">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="bg-blush py-14 sm:py-20 lg:py-28">
          <div className={`${container} grid gap-10 sm:gap-14 lg:grid-cols-[0.8fr_1.2fr]`}>
            <div>
              <p className="text-sm font-semibold text-rose">Client reviews</p>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight text-plum">
                What our clients say
              </h2>
              <p className="mt-6 flex items-baseline gap-3 text-plum sm:mt-8">
                <span className="font-display text-6xl sm:text-7xl">{site.rating.value}</span>
                <span className="text-plum-soft">
                  out of 5, rated by {site.rating.count} clients
                </span>
              </p>
            </div>
            <div className="grid gap-8 sm:gap-10">
              {reviews.map((r) => (
                <figure key={r.name} className="border-l-2 border-rose pl-5 sm:pl-8">
                  <blockquote className="font-display text-xl italic leading-snug text-plum sm:text-3xl">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-plum-soft">{r.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="bg-plum py-16 text-paper sm:py-24 lg:py-32">
          <div className={`${container} flex flex-col items-center text-center`}>
            <h2 className="max-w-[18ch] font-display text-[clamp(2.25rem,7vw,5rem)] leading-[1.03] tracking-tight">
              Your chair is ready at Aswini Junction
            </h2>
            <span aria-hidden="true" className="mt-7 h-px w-16 bg-blush/50 sm:mt-9" />
            <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-blush/85 sm:mt-9 sm:text-lg">
              Pick a service and a time that suits you. Our team will contact you to confirm your slot.
            </p>
            <div className="mt-9 flex w-full flex-col gap-3 sm:mt-11 sm:w-auto sm:flex-row">
              <a href="#book" className="inline-flex items-center justify-center rounded-md bg-blush px-7 py-3.5 text-base font-semibold text-plum transition-colors hover:bg-paper">
                Book appointment
              </a>
              <a href={waGeneral} target="_blank" rel="noopener noreferrer" className={`${btnLight} gap-2 px-7`}>
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
            <p className="mt-8 text-sm text-blush/70">
              Open daily, 10 AM to 9 PM. Until 9:30 PM Friday to Sunday.
            </p>
          </div>
        </section>
      </main>

      <footer id="visit" className="bg-ink pb-[calc(6rem+env(safe-area-inset-bottom))] pt-14 text-paper sm:pt-16 md:pb-12">
        <div className={`${container} grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:gap-12`}>
          <div className="col-span-2 md:col-span-1">
            <Wordmark light />
            <p className="mt-5 max-w-[32ch] text-sm leading-relaxed text-paper/65">
              Hair, skin, nails and makeup for everyone, in a Paris-inspired salon.
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h2 className="text-sm font-semibold text-blush">Visit</h2>
            <address className="mt-3 text-sm not-italic leading-relaxed text-paper/80">
              {site.address.line1}
              <br />
              {site.address.city}, {site.address.region}
            </address>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-paper underline underline-offset-4 hover:text-blush">
              Get directions
            </a>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-blush">Hours</h2>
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
            <h2 className="text-sm font-semibold text-blush">Contact</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href={site.phoneHref} className="text-paper/80 hover:text-paper">{site.phoneDisplay}</a></li>
              <li><a href={waGeneral} target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-paper">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className={`${container} mt-12 sm:mt-14`}>
          <div className="relative h-56 overflow-hidden rounded-lg bg-plum-soft sm:h-72">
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
              <span className="inline-flex items-center gap-2 rounded-md bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-lg transition-colors group-hover:bg-blush">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 text-rose" fill="currentColor">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </svg>
                Open in Google Maps
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </a>
          </div>
        </div>
        <p className={`${container} mt-12 text-xs text-paper/45 sm:mt-14`}>
          © {site.name} {site.branch}. All rights reserved.
        </p>
      </footer>

      {/* Mobile action bar */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <a href={site.phoneHref} className="flex items-center justify-center py-4 text-center text-sm font-semibold text-ink">Call</a>
        <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 border-x border-line py-4 text-sm font-semibold text-ink">
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
        <a href="#book" className="flex items-center justify-center bg-rose py-4 text-center text-sm font-semibold text-paper">Book</a>
      </nav>
    </>
  );
}
