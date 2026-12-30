import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

// Describes what the site does today. Update it (and the date) if the booking form, where bookings
// are stored, or any third-party embed or analytics changes.
// TODO before launch: the salon must confirm "How long we keep it" and "Children".
const updated = { iso: "2026-12-31", text: "31 December 2026" };

export const metadata: Metadata = {
  title: `Privacy policy | ${site.name} ${site.branch}`,
  description: `What ${site.name} ${site.branch} collects when you book online, why, and how to have it corrected or deleted.`,
};

const container = "mx-auto w-full max-w-3xl px-5 sm:px-8";
const link = "font-medium text-ink underline decoration-latte underline-offset-4 hover:decoration-ink";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10 sm:mt-12">
      <h2 className="font-display text-2xl leading-tight sm:text-3xl">{title}</h2>
      <div className="mt-3 space-y-4 leading-relaxed text-stone">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  const phone = (
    <a href={site.phoneHref} className={`${link} whitespace-nowrap`}>
      {site.phoneDisplay}
    </a>
  );

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line">
        <div className={`${container} flex h-16 items-center justify-between gap-4 sm:h-18`}>
          <Link href="/" aria-label={`${site.name} ${site.branch}, home`}>
            <Image src="/logo-black.png" alt="" width={960} height={260} loading="eager" className="h-9 w-auto sm:h-11" />
          </Link>
          <Link href="/" className="text-sm font-medium text-stone hover:text-ink">
            Back to home
          </Link>
        </div>
      </header>

      <main className={`${container} flex-1 py-12 sm:py-16`}>
        <h1 className="font-display text-[clamp(2.5rem,7vw,4rem)] leading-[1.05] tracking-tight">Privacy policy</h1>
        <p className="mt-3 text-sm text-stone">
          Last updated <time dateTime={updated.iso}>{updated.text}</time>
        </p>
        <p className="mt-6 text-lg leading-relaxed">
          We ask only for what we need to arrange your appointment. We do not sell your details.
        </p>

        <Section title="What we collect">
          <p>When you send the booking form, we receive:</p>
          <ul className="list-disc space-y-1.5 pl-5 marker:text-latte">
            <li>your full name</li>
            <li>your mobile number</li>
            <li>the service you would like</li>
            <li>your preferred date and time, if you choose them</li>
          </ul>
          <p>If you call or message us on WhatsApp, we also receive your number and whatever you tell us.</p>
        </Section>

        <Section title="How we use it">
          <p>
            We use these details to contact you and confirm your booking. By sending the form, you agree to
            this use.
          </p>
        </Section>

        <Section title="Where it is stored">
          <p>
            Booking requests are saved in a Google Sheet used by the salon. Google stores this data for us and
            may keep it on servers outside India.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep booking details for as long as we need them to manage your appointment, or as the law
            requires. You can ask us to delete them sooner.
          </p>
        </Section>

        <Section title="Cookies and other services">
          <p>We do not set cookies on this website or use analytics or advertising trackers.</p>
          <p>
            Our home page shows a Google map. When it loads, Google receives your IP address and browser details
            and may set its own cookies. Links to Google Maps and WhatsApp open those services. The{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={link}>
              Google privacy policy
            </a>{" "}
            and{" "}
            <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>
              WhatsApp privacy policy
            </a>{" "}
            explain how they handle your data.
          </p>
          <p>
            The company that hosts this website may keep standard technical logs, such as IP addresses, to run it
            securely.
          </p>
        </Section>

        <Section title="Your choices">
          <p>
            You can ask to see the details we hold about you, have them corrected or deleted, or withdraw your
            consent. Call us on {phone} or ask at the salon. We may check that the request comes from you.
          </p>
          <p>
            If we do not resolve a concern, you may have the right to complain to the Data Protection Board of
            India.
          </p>
        </Section>

        <Section title="Children">
          <p>If you are under 18, please ask a parent or guardian to book for you.</p>
        </Section>

        <Section title="Contact us">
          <address className="not-italic">
            {site.name} {site.branch}
            <br />
            {site.address.line1}
            <br />
            {site.address.city}, {site.address.region}
            <br />
            {phone}
          </address>
          <p>If this policy changes, we will post the new version here and update the date at the top.</p>
        </Section>
      </main>

      <footer className="bg-ink py-6 text-paper">
        <p className={`${container} text-xs text-paper/70`}>
          © {site.name} {site.branch}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
