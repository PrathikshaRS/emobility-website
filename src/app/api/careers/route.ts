import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  cleanOptional,
  cleanString,
  isHoneypotTriggered,
  isValidEmail,
  isValidHttpUrl,
  isValidPhone,
  parseJsonBody,
} from "@/lib/form-validation";
import { isRateLimited } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    if (isRateLimited(req, "careers")) {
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
    const email = cleanString(body.email, 180);
    const city = cleanString(body.city, 100);
    const position = cleanString(body.position, 120);
    const resumeLink = cleanOptional(body.resume_link, 500);

    if (!fullName || !city || !position) {
      return NextResponse.json(
        { error: "Please fill in all required candidate details." },
        { status: 400 }
      );
    }
    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid mobile number." },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (resumeLink && !isValidHttpUrl(resumeLink)) {
      return NextResponse.json(
        { error: "Resume link must start with https:// or http://." },
        { status: 400 }
      );
    }

    const created = await db.careerApplication.create({
      data: {
        fullName,
        phone,
        email,
        city,
        position,
        experience: cleanOptional(body.experience, 80),
        resumeLink,
        message: cleanOptional(body.message, 1200),
      },
    });

    return NextResponse.json({ ok: true, id: created.id }, { status: 201 });
  } catch (err) {
    console.error("Failed to save career application:", err instanceof Error ? err.message : "Unknown error");
    return NextResponse.json(
      { error: "Unable to submit application right now. Please try again shortly." },
      { status: 500 }
    );
  }
}