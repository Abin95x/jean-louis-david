import { serviceOptions } from "@/lib/site";

const FIELDS = ["name", "phone", "service", "date", "time"] as const;
const MAX_LEN = 120;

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

  const row = new URLSearchParams();
  for (const key of FIELDS) {
    const value = String(input.get(key) ?? "").trim().slice(0, MAX_LEN);
    row.set(key, asCellText(value));
  }

  if (!row.get("name") || !row.get("phone") || !row.get("service")) {
    return Response.json({ ok: false, error: "Name, phone and service are required" }, { status: 400 });
  }
  if (!(serviceOptions as readonly string[]).includes(String(input.get("service")))) {
    return Response.json({ ok: false, error: "Unknown service" }, { status: 400 });
  }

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
