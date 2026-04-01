import { NextRequest, NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validations/inquiry";

type RateValue = { count: number; expiresAt: number };

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 8;
const rateStore = new Map<string, RateValue>();

function getClientIp(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }
  return "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const existing = rateStore.get(ip);

  if (!existing || existing.expiresAt < now) {
    rateStore.set(ip, { count: 1, expiresAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT) {
    return true;
  }

  existing.count += 1;
  rateStore.set(ip, existing);
  return false;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 },
    );
  }

  const body = await req.json();
  const parsed = inquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid form input.", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  return NextResponse.json(
    {
      success: true,
      message:
        "Inquiry received. Our reservations team will contact you shortly.",
    },
    { status: 200 },
  );
}
