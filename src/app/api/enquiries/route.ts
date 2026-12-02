import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  cleanOptional,
  cleanString,
  isHoneypotTriggered,
  isValidEmail,
  isValidPhone,
  parseJsonBody,
} from "@/lib/form-validation";
import { isRateLimited } from "@/lib/rate-limit";

const ALLOWED_KINDS = new Set(["contact", "partnership", "consultation"]);

export async function POST(req: NextRequest) {
  try {
    if (isRateLimited(req, "enquiries")) {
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

    const rawKind = cleanString(body.kind, 30) || "contact";
    const kind = ALLOWED_KINDS.has(rawKind) ? rawKind : "contact";
    const fullName = cleanString(body.full_name, 120);
    const phone = cleanString(body.phone, 30);
    const email = cleanOptional(body.email, 180);
    const location = cleanString(body.location, 140) || "Gwalior";
    const service = cleanString(body.service, 120);
    const companyName = cleanOptional(body.company_name, 160);
    const partnershipType = cleanOptional(body.partnership_type, 160);

    if (!fullName) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid mobile number." },
        { status: 400 }
      );
    }
    if (email && !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (!service) {
      return NextResponse.json(
        { error: "Please select a service." },
        { status: 400 }
      );
    }
    if (kind === "partnership" && (!companyName || !partnershipType)) {
      return NextResponse.json(
        { error: "Please enter your company name and partnership interest." },
        { status: 400 }
      );
    }

    const created = await db.enquiry.create({
      data: {
        kind,
        fullName,
        phone,
        email,
        location,
        service,
        propertyType: cleanOptional(body.property_type, 60),
        solarCapacity: cleanOptional(body.solar_capacity, 80),
        chargerType: cleanOptional(body.charger_type, 60),
        installationAddress: cleanOptional(body.installation_address, 300),
        companyName,
        partnershipType,
        message: cleanOptional(body.message, 1200),
      },
    });

    return NextResponse.json({ ok: true, id: created.id }, { status: 201 });
  } catch (err) {
    console.error("Failed to save enquiry:", err instanceof Error ? err.message : "Unknown error");
    return NextResponse.json(
      { error: "Unable to submit right now. Please try again or call +91 88825 37368." },
      { status: 500 }
    );
  }
}