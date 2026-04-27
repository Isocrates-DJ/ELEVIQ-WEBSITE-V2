import { NextResponse } from "next/server";
import { appendRecord, countRecords, isEmail, nonEmpty } from "@/lib/storage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const count = await countRecords("waitlist");
  return NextResponse.json({ count });
}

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

  const { name, email, company, focus } = body;

  if (!isEmail(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }
  if (!nonEmpty(name, 120)) {
    return NextResponse.json(
      { error: "Tell us your name." },
      { status: 400 },
    );
  }

  await appendRecord("waitlist", {
    name: (name as string).trim(),
    email: (email as string).trim().toLowerCase(),
    company: nonEmpty(company, 200) ? (company as string).trim() : null,
    focus: nonEmpty(focus, 60) ? (focus as string).trim() : null,
  });

  const position = await countRecords("waitlist");

  return NextResponse.json({ ok: true, position });
}
