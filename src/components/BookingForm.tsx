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

export function BookingForm() {
  const [sentLink, setSentLink] = useState<string | null>(null);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const date = String(data.get("date") || "");
    const time = String(data.get("time") || "");
    const lines = [
      "Hello Jean Louis David Thrissur, I'd like to book an appointment.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      date || time ? `Preferred: ${[date, time].filter(Boolean).join(", ")}` : "",
    ].filter(Boolean);
    const link = whatsappLink(lines.join("\n"));
    setSentLink(link);
    // Open WhatsApp synchronously (popup blockers reject it after an await),
    // then record the booking in the Google Sheet in the background.
    window.open(link, "_blank", "noopener,noreferrer");
    fetch("/api/booking", { method: "POST", body: data, keepalive: true })
      .then((res) => {
        if (!res.ok) console.error("Booking was not saved to the sheet", res.status);
      })
      .catch((err) => console.error("Booking was not saved to the sheet", err));
  }

  if (sentLink) {
    return (
      <div className="rounded-lg bg-paper p-5 text-ink shadow-[0_24px_60px_-30px_rgb(46_26_36/0.6)] sm:p-9" role="status">
        <h2 className="font-display text-2xl sm:text-3xl">Almost done</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-stone">
          Your booking request is ready in WhatsApp. Send the message there and our team will
          confirm your slot.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            href={sentLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md bg-rose px-5 py-3 text-sm font-semibold text-paper hover:bg-plum"
          >
            Open WhatsApp again
          </a>
          <button
            type="button"
            onClick={() => setSentLink(null)}
            className="text-sm font-medium text-stone underline underline-offset-4 hover:text-ink"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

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

      <button
        type="submit"
        className="mt-6 w-full rounded-md bg-rose px-5 py-3.5 text-base sm:mt-7 font-semibold text-paper transition-colors hover:bg-plum"
      >
        Request appointment
      </button>
      <p className="mt-3 text-xs leading-relaxed text-stone">
        Your request opens in WhatsApp. We only use your details to confirm this booking.
      </p>
    </form>
  );
}
