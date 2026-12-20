import { sql } from "@/lib/db";
import { getFacility } from "@/lib/catalog";

const KINDS = new Set(["list-facility", "pilot-intro"]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type InquiryBody = {
  kind?: string;
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  facilitySlug?: string;
  facilityName?: string;
  state?: string;
  website?: string;
  productFormat?: string;
  targetQuantity?: string;
  message?: string;
  featuredInterest?: boolean;
  websiteConfirm?: string;
};

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function optionalUrl(value: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  let body: InquiryBody;
  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  if (clean(body.websiteConfirm, 200)) {
    return Response.json({ ok: true });
  }

  const kind = clean(body.kind, 40);
  const name = clean(body.name, 120);
  const email = clean(body.email, 160).toLowerCase();
  const message = clean(body.message, 4000);
  const company = clean(body.company, 160);
  const phone = clean(body.phone, 40);
  const state = clean(body.state, 40);
  const productFormat = clean(body.productFormat, 80);
  const targetQuantity = clean(body.targetQuantity, 80);
  const facilitySlug = clean(body.facilitySlug, 80);
  const facilityNameInput = clean(body.facilityName, 160);
  const websiteRaw = clean(body.website, 300);
  const website = optionalUrl(websiteRaw);

  if (!KINDS.has(kind)) {
    return Response.json({ error: "Choose a valid request type." }, { status: 400 });
  }
  if (name.length < 2) {
    return Response.json({ error: "Enter your name." }, { status: 400 });
  }
  if (!EMAIL.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (message.length < 12) {
    return Response.json({ error: "Add a short note so we know what you need." }, { status: 400 });
  }
  if (websiteRaw && !website) {
    return Response.json({ error: "Enter a website that starts with http:// or https://." }, { status: 400 });
  }

  const facility = facilitySlug ? getFacility(facilitySlug) : undefined;
  if (facilitySlug && !facility) {
    return Response.json({ error: "That facility is not in the directory." }, { status: 400 });
  }

  const recent = await sql<{ count: string }>(
    "select count(*)::text as count from inquiries where email = $1 and created_at > now() - interval '1 day'",
    [email],
  );
  if (Number(recent[0]?.count ?? 0) >= 5) {
    return Response.json({ error: "This email has sent several requests today. Try again tomorrow." }, { status: 429 });
  }

  await sql(
    `insert into inquiries (
      kind, name, email, company, phone, facility_slug, facility_name, state, website,
      product_format, target_quantity, message, featured_interest
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
    [
      kind,
      name,
      email,
      company || null,
      phone || null,
      facility?.slug ?? null,
      facility?.name ?? (facilityNameInput || null),
      state || null,
      website,
      productFormat || null,
      targetQuantity || null,
      message,
      Boolean(body.featuredInterest),
    ],
  );

  return Response.json({ ok: true });
}
