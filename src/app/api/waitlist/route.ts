import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const { name, email, challenge } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const firstName = name?.split(" ")[0] ?? "";
    const lastName = name?.split(" ").slice(1).join(" ") ?? "";

    // Add to Resend Audience so you can track + email the whole list later
    if (process.env.RESEND_AUDIENCE_ID) {
      await resend.contacts.create({
        email,
        firstName,
        lastName,
        audienceId: process.env.RESEND_AUDIENCE_ID,
        unsubscribed: false,
      });
    }

    // Notify yourself with the submission data
    await resend.emails.send({
      from: "ELVQ Waitlist <noreply@elvq.net>",
      to: "inquiries@elvq.net",
      replyTo: email,
      subject: `New waitlist signup — ${name || email}`,
      text: [
        `Name:      ${name || "—"}`,
        `Email:     ${email}`,
        ``,
        `Biggest challenge:`,
        challenge || "—",
      ].join("\n"),
    });

    // Send the user a confirmation
    await resend.emails.send({
      from: "Julian @ ELVQ <julian@elvq.net>",
      to: email,
      subject: "You're on the ELVQ waitlist",
      text: [
        `Hi ${firstName || "there"},`,
        ``,
        `You're on the list. Early access goes out in order of signup — you'll hear from me personally as soon as your spot is ready.`,
        ``,
        `In the meantime, you can read more about what we're building:`,
        `→ https://elvq.com/platform`,
        `→ https://elvq.com/roadmap`,
        ``,
        `— Julian`,
        `ELVQ`,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[waitlist] send error:", err);
    return NextResponse.json({ error: "Failed to join waitlist" }, { status: 500 });
  }
}
