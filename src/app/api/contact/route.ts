import { NextResponse } from "next/server";
import { appendRecord, isEmail, nonEmpty } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VALID_TOPICS = new Set([
  "intro-call",
  "pilot",
  "partnership",
  "press",
  "other",
]);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const { name, email, company, role, topic, preferredTime, message } = body;

  if (!nonEmpty(name, 120)) {
    return NextResponse.json(
      { error: "Tell us your name." },
      { status: 400 },
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }
  if (!nonEmpty(message, 4000)) {
    return NextResponse.json(
      { error: "Add a short note about what you'd like to discuss." },
      { status: 400 },
    );
  }

  const normalizedTopic =
    typeof topic === "string" && VALID_TOPICS.has(topic) ? topic : "other";

  await appendRecord("contacts", {
    name: (name as string).trim(),
    email: (email as string).trim().toLowerCase(),
    company: nonEmpty(company, 200) ? (company as string).trim() : null,
    role: nonEmpty(role, 120) ? (role as string).trim() : null,
    topic: normalizedTopic,
    preferredTime: nonEmpty(preferredTime, 200)
      ? (preferredTime as string).trim()
      : null,
    message: (message as string).trim(),
  });

  return NextResponse.json({ ok: true });
}
