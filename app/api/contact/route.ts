import { NextResponse } from "next/server";
import { Resend } from "resend";

// Run on the Node runtime so the SDK works correctly
export const runtime = "nodejs";
// Cache off; this is a write endpoint
export const dynamic = "force-dynamic";

type Payload = {
  name?: string;
  email?: string;
  message?: string;
  /** Honeypot field — bots fill it, humans don't. */
  company?: string;
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Tiny in-process rate limit: max 5 submissions / 10 min / IP.
// Replace with Upstash/Redis for multi-instance prod.
const buckets = new Map<string, number[]>();
function rateLimit(ip: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const arr = (buckets.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (arr.length >= limit) return false;
  arr.push(now);
  buckets.set(ip, arr);
  return true;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL || "devxodex01@gmail.com";
    const from =
      process.env.CONTACT_FROM_EMAIL || "DevCodeX.Hub <onboarding@resend.dev>";

    if (!apiKey) {
      console.error("[contact] RESEND_API_KEY is missing");
      return NextResponse.json(
        { error: "Email service is not configured on this deployment." },
        { status: 503 },
      );
    }

    const body = (await req.json().catch(() => ({}))) as Payload;

    // Honeypot — silently accept & drop bot submissions
    if (body.company && body.company.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = (body.name ?? "").trim().slice(0, 200);
    const email = (body.email ?? "").trim().slice(0, 320);
    const message = (body.message ?? "").trim().slice(0, 5000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 },
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "That email doesn't look quite right." },
        { status: 400 },
      );
    }

    // Light rate limit by IP
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    if (!rateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests — try again in a few minutes." },
        { status: 429 },
      );
    }

    const resend = new Resend(apiKey);

    const subject = `New message from ${name} — DevCodeX.Hub`;

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px;">
        <div style="border-radius: 16px; overflow: hidden; background: #0a0a0f; border: 1px solid rgba(0,212,255,0.3);">
          <div style="padding: 24px; background: linear-gradient(135deg, rgba(0,212,255,0.12), rgba(138,43,226,0.12)); border-bottom: 1px solid rgba(255,255,255,0.06);">
            <div style="font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(255,255,255,0.55);">
              DevCodeX.Hub — Contact Form
            </div>
            <div style="margin-top: 8px; font-size: 22px; font-weight: 600; color: #fff;">
              ${escapeHtml(name)} reached out
            </div>
          </div>
          <div style="padding: 24px; color: rgba(255,255,255,0.85); font-size: 14px; line-height: 1.6;">
            <table cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 6px 0; color: rgba(255,255,255,0.5); width: 80px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em;">Name</td>
                <td style="padding: 6px 0;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: rgba(255,255,255,0.5); width: 80px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em;">Email</td>
                <td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #00d4ff; text-decoration: none;">${escapeHtml(email)}</a></td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: rgba(255,255,255,0.5); width: 80px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em;">Sent</td>
                <td style="padding: 6px 0;">${new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</td>
              </tr>
            </table>
            <div style="margin-top: 18px; padding: 16px; border-radius: 12px; background: rgba(255,255,255,0.04); border-left: 3px solid #00d4ff; white-space: pre-wrap;">${escapeHtml(message)}</div>
            <div style="margin-top: 22px; text-align: center;">
              <a href="mailto:${escapeHtml(email)}" style="display: inline-block; padding: 12px 22px; border-radius: 999px; background: linear-gradient(135deg, #00ffff, #00d4ff, #8a2be2); color: #050505; font-weight: 600; text-decoration: none; font-size: 14px;">
                Reply to ${escapeHtml(name)}
              </a>
            </div>
          </div>
        </div>
        <p style="margin-top: 16px; font-size: 11px; color: rgba(255,255,255,0.35); text-align: center;">
          Sent from the DevCodeX.Hub landing page · devcodex.hub
        </p>
      </div>
    `;

    const text = [
      `New message from ${name} via DevCodeX.Hub`,
      ``,
      `From:  ${name} <${email}>`,
      `Sent:  ${new Date().toISOString()}`,
      ``,
      `Message:`,
      message,
      ``,
      `— Reply directly to this email to respond to ${name}.`,
    ].join("\n");

    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject,
      html,
      text,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json(
        { error: "Couldn't send right now. Email me directly at " + to },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected error. Please email devxodex01@gmail.com directly." },
      { status: 500 },
    );
  }
}

// Friendly response for accidental GETs
export async function GET() {
  return NextResponse.json({
    ok: true,
    hint: "POST { name, email, message } to this endpoint to send a message.",
  });
}
