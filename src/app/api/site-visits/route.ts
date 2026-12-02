import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  cleanOptional,
  cleanString,
  isHoneypotTriggered,
  isValidFutureOrTodayDate,
  isValidPhone,
  parseJsonBody,
} from "@/lib/form-validation";
import { isRateLimited } from "@/lib/rate-limit";

const ALLOWED_TIMES = new Set([
  "Morning (10 AM–1 PM)",
  "Afternoon (1 PM–4 PM)",
  "Evening (4 PM–6 PM)",
]);

export async function POST(req: NextRequest) {
  try {
    if (isRateLimited(req, "site-visits")) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await parseJsonBody(req);
    if (!body) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    if (isHoneypotTriggered(body)) {
      return NextResponse.json({ ok: true });
    }

    const fullName = cleanString(body.full_name, 120);
    const phone = cleanString(body.phone, 30);
    const location = cleanString(body.location, 140);
    const visitService = cleanString(body.visit_service, 100);
    const preferredDate = cleanString(body.preferred_date, 20);
    const preferredTime = cleanString(body.preferred_time, 60);
    const installationAddress = cleanString(body.installation_address, 300);

    if (
      !fullName ||
      !location ||
      !visitService ||
      !preferredDate ||
      !preferredTime ||
      !installationAddress
    ) {
      return NextResponse.json(
        { error: "Please fill in all required site visit details." },
        { status: 400 }
      );
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid mobile number." },
        { status: 400 }
      );
    }
    if (!isValidFutureOrTodayDate(preferredDate)) {
      return NextResponse.json(
        { error: "Please choose today or a future preferred date." },
        { status: 400 }
      );
    }
    if (!ALLOWED_TIMES.has(preferredTime)) {
      return NextResponse.json(
        { error: "Please choose a valid preferred time slot." },
        { status: 400 }
      );
    }

    const created = await db.siteVisitBooking.create({
      data: {
        fullName,
        phone,
        location,
        visitService,
        preferredDate,
        preferredTime,
        installationAddress,
        message: cleanOptional(body.message, 1000),
      },
    });

    return NextResponse.json({ ok: true, id: created.id }, { status: 201 });
  } catch (err) {
    console.error("Failed to save site visit:", err instanceof Error ? err.message : "Unknown error");
    return NextResponse.json(
      { error: "Unable to submit booking right now. Please try again shortly." },
      { status: 500 }
    );
  }
}