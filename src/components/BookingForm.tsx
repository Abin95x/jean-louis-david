"use client";

import { useState, type ChangeEvent, type FocusEvent, type SubmitEvent } from "react";
import {
  bookingFields,
  isoDateInIndia,
  MAX_DAYS_AHEAD,
  normalizePhone,
  readBooking,
  timeSlots,
  validateBooking,
  validateField,
  type BookingErrors,
  type BookingField,
} from "@/lib/booking";
import { serviceOptions, whatsappLink } from "@/lib/site";

function plusDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const fieldBase =
  "w-full rounded-md border bg-paper min-h-12 px-3.5 py-3 text-base text-ink placeholder:text-stone/70 focus:outline-none focus:ring-2";
const fieldOk = "border-line focus:border-stone focus:ring-latte/40";
const fieldBad = "border-danger ring-1 ring-danger focus:border-danger focus:ring-danger/30";
const label = "mb-1.5 block text-sm font-medium text-ink";

// `height` keeps the confirmation card the same size as the form it replaces, so the hero does not jump.
type Status = { state: "idle" | "sending" | "error" } | { state: "sent"; phone: string; height: number };

export function BookingForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<BookingErrors>({});

  function values(form: HTMLFormElement) {
    return readBooking(new FormData(form));
  }

  function setFieldError(name: BookingField, message: string | undefined) {
    setErrors((prev) => {
      if (prev[name] === message) return prev;
      const next = { ...prev };
      if (message) next[name] = message;
      else delete next[name];
      return next;
    });
  }

  // Check a field when the user leaves it.
  function handleBlur(e: FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    const name = e.currentTarget.name as BookingField;
    if (name === "phone" || name === "name") {
      // Only flag an empty required field on blur once the user has typed something.
      if (!e.currentTarget.value.trim() && !errors[name]) return;
    }
    setFieldError(name, validateField(name, values(e.currentTarget.form!)));
  }

  // Once a field shows an error, re-check it as the user fixes it.
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const name = e.currentTarget.name as BookingField;
    if (name === "phone") {
      // Digits only. A pasted "+91 98765 43210" or "098765…" becomes the 10-digit number.
      const el = e.currentTarget;
      const cleaned = normalizePhone(el.value).slice(0, 10);
      if (el.value !== cleaned) el.value = cleaned;
    }
    const v = values(e.currentTarget.form!);
    const isSelect = e.currentTarget.tagName === "SELECT" || e.currentTarget.type === "date";
    if (errors[name] || isSelect) setFieldError(name, validateField(name, v));
    // A new date can make the chosen time valid or invalid.
    if (name === "date" && v.time) setFieldError("time", validateField("time", v));
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = values(form);
    const found = validateBooking(v);
    setErrors(found);
    const firstBad = bookingFields.find((f) => found[f]);
    if (firstBad) {
      (form.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
      return;
    }

    const data = new FormData(form);
    data.set("phone", `+91 ${normalizePhone(v.phone)}`);
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/booking", { method: "POST", body: data });
      if (res.status === 400) {
        const body = (await res.json().catch(() => null)) as { errors?: BookingErrors } | null;
        if (body?.errors && Object.keys(body.errors).length) {
          setErrors(body.errors);
          setStatus({ state: "idle" });
          return;
        }
      }
      if (!res.ok) throw new Error(`Booking request failed: ${res.status}`);
      const height = form.offsetHeight;
      form.reset();
      setErrors({});
      setStatus({ state: "sent", phone: `+91 ${normalizePhone(v.phone)}`, height });
    } catch (err) {
      console.error(err);
      setStatus({ state: "error" });
    }
  }

  if (status.state === "sent") {
    return (
      <div
        className="flex flex-col justify-center rounded-lg border-t-2 border-latte bg-paper p-5 text-ink shadow-[0_24px_60px_-30px_rgb(0_0_0/0.8)] sm:p-9"
        style={{ minHeight: status.height }}
        role="status"
      >
        <h2 className="font-display text-2xl sm:text-3xl">Request received</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-stone">
          Thank you. Our team will contact you on {status.phone} to confirm your slot.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-6 self-start text-sm font-medium text-stone underline underline-offset-4 hover:text-ink"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  const sending = status.state === "sending";

  const cls = (name: BookingField, extra = "") => `${fieldBase} ${errors[name] ? fieldBad : fieldOk} ${extra}`;
  const a11y = (name: BookingField) => ({
    name,
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onBlur: handleBlur,
    onChange: handleChange,
  });
  const errorText = (name: BookingField) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-danger">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-lg border-t-2 border-latte bg-paper p-5 text-ink shadow-[0_24px_60px_-30px_rgb(0_0_0/0.8)] sm:p-9"
      aria-labelledby="book-title"
    >
      <h2 id="book-title" className="font-display text-2xl leading-tight sm:text-3xl">
        Book your appointment
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-stone">
        Share your details and our team will confirm your slot. Fields marked * are required.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4">
        <div>
          <label htmlFor="name" className={label}>Full name *</label>
          <input {...a11y("name")} required autoComplete="name" maxLength={60} className={cls("name")} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone *<span className="sr-only"> (Indian mobile, +91)</span></label>
          <div
            className={`flex min-h-12 items-stretch overflow-hidden rounded-md border bg-paper focus-within:ring-2 ${
              errors.phone
                ? "border-danger ring-1 ring-danger focus-within:ring-danger/30"
                : "border-line focus-within:border-stone focus-within:ring-latte/40"
            }`}
          >
            <span aria-hidden="true" className="flex items-center border-r border-line bg-card px-3.5 text-base text-stone">
              +91
            </span>
            <input
              {...a11y("phone")}
              type="tel"
              required
              inputMode="numeric"
              autoComplete="tel-national"
              pattern="[0-9]*"
              placeholder="98765 43210"
              style={{ outline: "none" }} // the wrapper shows the focus ring
              className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-base text-ink placeholder:text-stone/70"
            />
          </div>
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor="service" className={label}>Preferred service *</label>
          <select {...a11y("service")} required defaultValue="" className={cls("service")}>
            <option value="" disabled>Choose a service</option>
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {errorText("service")}
        </div>
        <fieldset className="grid min-w-0 grid-cols-1 gap-3 min-[400px]:grid-cols-2">
          <legend className={label}>
            Preferred date and time <span className="font-normal text-stone">(optional)</span>
          </legend>
          <div className="min-w-0">
            <label className="sr-only" htmlFor="date">Date</label>
            <input
              {...a11y("date")}
              type="date"
              onFocus={(e) => {
                // Set limits on focus, not during render: "today" must come from the visitor's clock.
                const today = isoDateInIndia();
                e.currentTarget.min = today;
                e.currentTarget.max = plusDays(today, MAX_DAYS_AHEAD);
              }}
              className={cls("date", "min-w-0 appearance-none")}
            />
            {errorText("date")}
          </div>
          <div className="min-w-0">
            <label className="sr-only" htmlFor="time">Time</label>
            <select {...a11y("time")} defaultValue="" className={cls("time")}>
              <option value="">Any time</option>
              {timeSlots.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            {errorText("time")}
          </div>
        </fieldset>
      </div>

      {status.state === "error" && (
        <p role="alert" className="mt-6 rounded-md bg-sand px-4 py-3 text-sm leading-relaxed text-ink">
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
        className="mt-6 w-full rounded-md bg-latte px-5 py-3.5 text-base sm:mt-7 font-semibold text-ink transition-colors hover:bg-ink hover:text-paper disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? "Sending…" : "Request appointment"}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-stone">
        We only use your details to confirm this booking.
      </p>
    </form>
  );
}
