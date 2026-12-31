import { NextRequest, NextResponse } from "next/server";
import { saveEnquiry } from "@/lib/enquiries";
import { rateLimit, cleanupRateLimitBuckets } from "@/lib/rateLimit";

type Payload = {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  preferredDate?: string;
  location?: string;
  budget?: string;
  message?: string;
  company?: string; // honeypot
  formStartedAt?: number;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s()\-]{7,20}$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  cleanupRateLimitBuckets();

  const ip = getClientIp(req);
  const limit = rateLimit(`enquiry:${ip}`, 5, 10 * 60 * 1000); // 5 per 10 min per IP
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries received from this device. Please try again a little later, or reach us directly by phone or email." },
      { status: 429 }
    );
  }

  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots often fill hidden fields.
  if (clean(body.company, 100)) {
    // Silently accept to avoid tipping off bots.
    return NextResponse.json({ ok: true, message: "Thank you. Your enquiry has been received." });
  }

  // Time-based spam check: reject impossibly fast submissions (< 3 seconds).
  const startedAt = typeof body.formStartedAt === "number" ? body.formStartedAt : 0;
  if (startedAt && Date.now() - startedAt < 3000) {
    return NextResponse.json(
      { ok: false, error: "Please take a moment to complete the form before submitting." },
      { status: 400 }
    );
  }

  const fullName = clean(body.fullName, 100);
  const email = clean(body.email, 200).toLowerCase();
  const phone = clean(body.phone, 30);
  const service = clean(body.service, 100);
  const preferredDate = clean(body.preferredDate, 40);
  const location = clean(body.location, 150);
  const budget = clean(body.budget, 60);
  const message = clean(body.message, 3000);

  const errors: Record<string, string> = {};
  if (!fullName || fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!email || !EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!phone || !PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (!service) errors.service = "Please select a service.";
  if (!message || message.length < 10) errors.message = "Please share a few details about your requirements (at least 10 characters).";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 400 });
  }

  try {
    await saveEnquiry(
      { fullName, email, phone, service, preferredDate, location, budget, message, source: "website-contact-form" },
      { ip }
    );

    return NextResponse.json({
      ok: true,
      message: "Thank you for reaching out. Your enquiry has been received — we'll get back to you soon to start planning something beautiful.",
    });
  } catch (err) {
    console.error("Failed to save enquiry:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong while sending your enquiry. Please try again, or contact us directly by phone or email." },
      { status: 500 }
    );
  }
}
