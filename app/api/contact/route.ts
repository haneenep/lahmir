import { NextResponse } from "next/server";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Validates the enquiry and emails it via Resend. Needs RESEND_API_KEY and CONTACT_TO_EMAIL (see .env.example). */
export async function POST(req: Request) {
  const d = await req.json().catch(() => null);
  if (!d || typeof d !== "object") return fail("Invalid request.");
  if (d.company) return NextResponse.json({ ok: true }); // honeypot: bots fill this hidden field
  const [name, email, interest, message] = ["name", "email", "interest", "message"].map((k) => String(d[k] ?? "").trim());
  if (!name || !message || name.length > 120 || message.length > 5000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return fail("Please complete name, a valid email and your message.");

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return fail("Online messaging is not available right now. Please try again soon.", 503);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "LAHMIR Website <onboarding@resend.dev>",
      to: [to], reply_to: email, subject: `New enquiry (${interest}) from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\n${message}`,
    }),
  });
  return res.ok ? NextResponse.json({ ok: true }) : fail("We could not send your message. Please try again.", 502);
}
