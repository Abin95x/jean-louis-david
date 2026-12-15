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
  "inline-flex items-center justify-center rounded-md bg-rose px-5 py-3 text-[15px] font-semibold text-paper transition-colors hover:bg-plum";
const btnLight =
  "inline-flex items-center justify-center rounded-md border border-blush/40 px-5 py-3 text-[15px] font-semibold text-blush transition-colors hover:bg-blush hover:text-plum";

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-display text-xl tracking-tight sm:text-2xl ${light ? "text-paper" : "text-ink"}`}>
        Jean Louis David
      </span>
      <span className={`mt-1 text-xs ${light ? "text-blush" : "text-stone"}`}>Paris, in Thrissur</span>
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

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className={`${container} flex h-18 items-center justify-between`}>
          <a href="#top" aria-label="Jean Louis David Thrissur, home">
            <Wordmark />
          </a>
          <nav aria-label="Main" className="flex items-center gap-6">
            <a href="#services" className="hidden text-sm font-medium text-stone hover:text-ink md:inline">Services</a>
            <a href="#reviews" className="hidden text-sm font-medium text-stone hover:text-ink md:inline">Reviews</a>
            <a href="#visit" className="hidden text-sm font-medium text-stone hover:text-ink md:inline">Visit us</a>
            <a href="#book" className={`${btnPrimary} px-4 py-2.5 text-sm`}>Book appointment</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero with booking form */}
        <section className="relative overflow-hidden bg-plum text-paper">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 top-1/2 hidden -translate-y-1/2 select-none font-display text-[28rem] italic leading-none text-plum-soft/50 lg:block"
          >
            JLD
          </div>
          <div className={`${container} relative grid gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:py-24`}>
            <div>
              <p className="text-sm text-blush">Aswini Junction, Thrissur</p>
              <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,6.5vw,5.75rem)] leading-[1.02] tracking-tight">
                Looking for the best salon in Thrissur?
              </h1>
              <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-blush/90">
                Expert stylists, premium products and a Paris-inspired experience at Aswini Junction.
                Book your slot today.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={waGeneral} target="_blank" rel="noopener noreferrer" className={`${btnLight} gap-2`}>
                  <WhatsAppIcon /> Message us on WhatsApp
                </a>
                <a href={site.phoneHref} className={btnLight}>Call {site.phoneDisplay}</a>
              </div>
              <p className="mt-8 text-sm text-blush/80">
                Open daily, 10 AM to 9 PM. Until 9:30 PM Friday to Sunday.
              </p>
            </div>
            <div id="book" className="scroll-mt-24">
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
                className={`py-7 pr-4 sm:py-9 ${i % 2 === 1 ? "pl-4 sm:pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-blush-deep lg:pl-6" : ""} ${i % 2 === 1 ? "border-l border-blush-deep" : ""}`}
              >
                <p className="font-display text-xl text-plum sm:text-2xl">{t.title}</p>
                <p className="mt-1.5 text-sm leading-snug text-plum-soft">{t.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section id="services" className="py-20 lg:py-28">
          <div className={container}>
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-rose">Our signature services</p>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight">
                Expert care for hair, skin and style
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-stone">
                Every visit starts with a consultation, so the result suits your hair, face and lifestyle.
              </p>
            </div>

            <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr_0.9fr] lg:gap-10">
              {serviceGroups.map((g) => (
                <div key={g.title}>
                  <h3 className="border-b border-ink pb-4 font-display text-3xl">{g.title}</h3>
                  <ul>
                    {g.items.map((item) => (
                      <li key={item} className="border-b border-line py-4 text-[16px] leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <aside className="flex flex-col justify-between rounded-lg bg-plum p-8 text-paper">
                <div>
                  <p className="text-sm text-blush">Featured offer</p>
                  <h3 className="mt-3 font-display text-3xl leading-tight">{offer.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-blush/85">{offer.note}</p>
                </div>
                <div className="mt-10">
                  <p className="font-display text-6xl">{offer.price}</p>
                  <a href="#book" className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-blush px-5 py-3 text-[15px] font-semibold text-plum transition-colors hover:bg-paper">
                    Book this package
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section className="border-y border-line bg-[#faf5f3] py-20 lg:py-24">
          <div className={container}>
            <h2 className="max-w-xl font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight">
              Why clients choose us
            </h2>
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map((r) => (
                <div key={r.title}>
                  <h3 className="font-display text-2xl">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-stone">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 lg:py-28">
          <div className={container}>
            <h2 className="max-w-xl font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight">
              How it works
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-ink pt-6">
                  <span className="font-display text-7xl leading-none text-rose" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-3xl">{s.title}</h3>
                  <p className="mt-2 max-w-[34ch] leading-relaxed text-stone">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="bg-blush py-20 lg:py-28">
          <div className={`${container} grid gap-14 lg:grid-cols-[0.8fr_1.2fr]`}>
            <div>
              <p className="text-sm font-semibold text-rose">Client reviews</p>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight text-plum">
                What our clients say
              </h2>
              <p className="mt-8 flex items-baseline gap-3 text-plum">
                <span className="font-display text-7xl">{site.rating.value}</span>
                <span className="text-plum-soft">
                  out of 5, rated by {site.rating.count} clients
                </span>
              </p>
            </div>
            <div className="grid gap-10">
              {reviews.map((r) => (
                <figure key={r.name} className="border-l-2 border-rose pl-6 sm:pl-8">
                  <blockquote className="font-display text-2xl italic leading-snug text-plum sm:text-3xl">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-plum-soft">{r.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="bg-plum py-20 text-paper lg:py-24">
          <div className={`${container} flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end`}>
            <h2 className="max-w-[16ch] font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] tracking-tight">
              Your chair is ready at Aswini Junction
            </h2>
            <div className="flex flex-wrap gap-3">
              <a href="#book" className="inline-flex items-center justify-center rounded-md bg-blush px-6 py-3.5 text-[15px] font-semibold text-plum transition-colors hover:bg-paper">
                Book appointment
              </a>
              <a href={waGeneral} target="_blank" rel="noopener noreferrer" className={`${btnLight} gap-2`}>
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer id="visit" className="bg-ink pb-28 pt-16 text-paper md:pb-12">
        <div className={`${container} grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]`}>
          <div>
            <Wordmark light />
            <p className="mt-5 max-w-[32ch] text-sm leading-relaxed text-paper/65">
              Hair, skin, nails and makeup for everyone, in a Paris-inspired salon.
            </p>
          </div>
          <div>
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
        <p className={`${container} mt-14 text-xs text-paper/45`}>
          © {site.name} {site.branch}. All rights reserved.
        </p>
      </footer>

      {/* Mobile action bar */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-line bg-paper md:hidden"
      >
        <a href={site.phoneHref} className="py-4 text-center text-sm font-semibold text-ink">Call</a>
        <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 border-x border-line py-4 text-sm font-semibold text-ink">
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
        <a href="#book" className="bg-rose py-4 text-center text-sm font-semibold text-paper">Book</a>
      </nav>
    </>
  );
}
