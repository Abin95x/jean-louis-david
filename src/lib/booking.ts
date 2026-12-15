import { serviceOptions } from "@/lib/site";

export const timeSlots = [
  "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM",
  "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM",
] as const;

export const MAX_DAYS_AHEAD = 90;

export type BookingField = "name" | "phone" | "service" | "date" | "time";
export type BookingInput = Record<BookingField, string>;
export type BookingErrors = Partial<Record<BookingField, string>>;

export const bookingFields: BookingField[] = ["name", "phone", "service", "date", "time"];

/** Digits only, without a leading +91 / 91 / 0. */
export function normalizePhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

/** YYYY-MM-DD for a date in the salon's time zone. */
export function isoDateInIndia(d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d);
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function slotHour(slot: string) {
  const [hm, period] = slot.split(" ");
  const h = Number(hm.split(":")[0]) % 12;
  return period === "PM" ? h + 12 : h;
}

function hourInIndia(d: Date) {
  return Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", hour12: false }).format(d),
  );
}

export function validateField(field: BookingField, v: BookingInput, now = new Date()): string | undefined {
  const value = v[field].trim();
  switch (field) {
    case "name":
      if (!value) return "Enter your full name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      if (value.length > 60) return "Name must be 60 characters or fewer.";
      if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(value)) return "Use letters only in your name.";
      return;
    case "phone": {
      if (!value) return "Enter your mobile number.";
      if (/[^\d\s+()-]/.test(value)) return "Use numbers only.";
      const digits = normalizePhone(value);
      if (digits.length !== 10) return "Enter a 10-digit mobile number.";
      if (!/^[6-9]/.test(digits)) return "Mobile numbers start with 6, 7, 8 or 9.";
      return;
    }
    case "service":
      if (!value) return "Choose a service.";
      if (!(serviceOptions as readonly string[]).includes(value)) return "Choose a service from the list.";
      return;
    case "date": {
      if (!value) return;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) return "Enter a valid date.";
      const today = isoDateInIndia(now);
      if (value < today) return "Choose today or a later date.";
      if (value > addDays(today, MAX_DAYS_AHEAD)) return `Choose a date within the next ${MAX_DAYS_AHEAD} days.`;
      return;
    }
    case "time":
      if (!value) return;
      if (!(timeSlots as readonly string[]).includes(value)) return "Choose a time from the list.";
      if (v.date.trim() === isoDateInIndia(now) && slotHour(value) <= hourInIndia(now)) {
        return "That time has passed today. Choose a later time.";
      }
      return;
  }
}

export function validateBooking(v: BookingInput, now = new Date()): BookingErrors {
  const errors: BookingErrors = {};
  for (const f of bookingFields) {
    const msg = validateField(f, v, now);
    if (msg) errors[f] = msg;
  }
  return errors;
}

export function readBooking(data: FormData): BookingInput {
  const get = (k: BookingField) => String(data.get(k) ?? "").trim();
  return { name: get("name"), phone: get("phone"), service: get("service"), date: get("date"), time: get("time") };
}
