import { bookingFields, normalizePhone, readBooking, validateBooking } from "@/lib/booking";

// Sheets treats values starting with these as formulas; force them to plain text.
function asCellText(value: string) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

export async function POST(request: Request) {
  const webhook = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhook) {
    console.error("GOOGLE_SHEET_WEBHOOK_URL is not set");
    return Response.json({ ok: false, error: "Booking storage is not configured" }, { status: 500 });
  }

  let input: FormData;
  try {
    input = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "Invalid form data" }, { status: 400 });
  }

  const booking = readBooking(input);
  const errors = validateBooking(booking);
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }
  booking.phone = `+91 ${normalizePhone(booking.phone)}`;

  const row = new URLSearchParams();
  for (const key of bookingFields) row.set(key, asCellText(booking[key]));

  try {
    const res = await fetch(webhook, { method: "POST", body: row, redirect: "follow" });
    const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !body?.ok) throw new Error(`Sheet webhook responded ${res.status}`);
  } catch (err) {
    console.error("Failed to save booking to Google Sheet", err);
    return Response.json({ ok: false, error: "Could not save booking" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
