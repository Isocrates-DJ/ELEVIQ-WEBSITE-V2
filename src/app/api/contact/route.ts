import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const TIER_LABELS: Record<string, string> = {
  start: "Start — €499/mo",
  grow: "Grow — €999/mo",
  scale: "Scale — €2,250+/mo",
  unsure: "Not sure yet",
};

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const { name, company, email, tier, challenge } = await req.json();

    if (!name || !email || !challenge) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await resend.emails.send({
      from: "ELVQ Website <noreply@elvq.net>",
      to: "inquiries@elvq.net",
      replyTo: email,
      subject: `Discovery call request — ${name}${company ? ` @ ${company}` : ""}`,
      text: [
        `Name:      ${name}`,
        `Company:   ${company || "—"}`,
        `Email:     ${email}`,
        `Tier:      ${TIER_LABELS[tier] ?? "—"}`,
        ``,
        `Challenge:`,
        challenge,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send error:", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
