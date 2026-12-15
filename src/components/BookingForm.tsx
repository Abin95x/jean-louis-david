"use client";

import { useState, type SubmitEvent } from "react";
import { serviceOptions, whatsappLink } from "@/lib/site";

const timeSlots = [
  "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM",
  "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM",
];

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

const field =
  "w-full rounded-md border border-line bg-paper min-h-12 px-3.5 py-3 text-base text-ink placeholder:text-stone/70 " +
  "focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20 user-invalid:border-rose";
const label = "mb-1.5 block text-sm font-medium text-ink";

type Status = { state: "idle" | "sending" | "error" } | { state: "sent"; phone: string };

export function BookingForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/booking", { method: "POST", body: data });
      if (!res.ok) throw new Error(`Booking request failed: ${res.status}`);
      form.reset();
      setStatus({ state: "sent", phone: String(data.get("phone")) });
    } catch (err) {
      console.error(err);
      setStatus({ state: "error" });
    }
  }

  if (status.state === "sent") {
    return (
      <div className="rounded-lg bg-paper p-5 text-ink shadow-[0_24px_60px_-30px_rgb(46_26_36/0.6)] sm:p-9" role="status">
        <h2 className="font-display text-2xl sm:text-3xl">Request received</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-stone">
          Thank you. Our team will contact you on {status.phone} to confirm your slot.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-6 text-sm font-medium text-stone underline underline-offset-4 hover:text-ink"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  const sending = status.state === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg bg-paper p-5 text-ink shadow-[0_24px_60px_-30px_rgb(46_26_36/0.6)] sm:p-9"
      aria-labelledby="book-title"
    >
      <h2 id="book-title" className="font-display text-2xl leading-tight sm:text-3xl">
        Book your appointment
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-stone">
        Share your details and our team will confirm your slot. Fields marked * are required.
      </p>

      <div className="mt-6 grid gap-4">
        <div>
          <label htmlFor="name" className={label}>Full name *</label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            inputMode="numeric"
            autoComplete="tel-national"
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            title="Enter a 10-digit mobile number"
            placeholder="10-digit mobile number"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="service" className={label}>Preferred service *</label>
          <select id="service" name="service" required defaultValue="" className={field}>
            <option value="" disabled>Choose a service</option>
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <fieldset className="grid gap-3 min-[400px]:grid-cols-2">
          <legend className={label}>Preferred date and time</legend>
          <label className="sr-only" htmlFor="date">Date</label>
          <input id="date" name="date" type="date" onFocus={(e) => (e.currentTarget.min = todayISO())} className={`${field} min-w-0 appearance-none`} />
          <label className="sr-only" htmlFor="time">Time</label>
          <select id="time" name="time" defaultValue="" className={field}>
            <option value="">Any time</option>
            {timeSlots.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </fieldset>
      </div>

      {status.state === "error" && (
        <p role="alert" className="mt-6 rounded-md bg-blush px-4 py-3 text-sm leading-relaxed text-plum">
          Your request could not be sent. Try again, or{" "}
          <a
            href={whatsappLink("Hello Jean Louis David Thrissur, I'd like to book an appointment.")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2"
          >
            message us on WhatsApp
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-6 w-full rounded-md bg-rose px-5 py-3.5 text-base sm:mt-7 font-semibold text-paper transition-colors hover:bg-plum disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? "Sending…" : "Request appointment"}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-stone">
        We only use your details to confirm this booking.
      </p>
    </form>
  );
}
