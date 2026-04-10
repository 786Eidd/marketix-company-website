import nodemailer from "nodemailer";
import type { ContactFormData } from "./validators";

/* ─────────────────────────────────────────
   Transport
───────────────────────────────────────── */
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: process.env.SMTP_SECURE === "true", // true for port 465
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/* ─────────────────────────────────────────
   HTML template — sent TO the company
───────────────────────────────────────── */
function buildAdminEmail(data: ContactFormData): string {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: 'Segoe UI', Arial, sans-serif; background:#f3f4f6; margin:0; padding:0; }
      .wrapper { max-width:600px; margin:32px auto; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,.08); }
      .header { background:#1d4ed8; padding:32px 40px; }
      .header h1 { color:#fff; margin:0; font-size:22px; font-weight:800; letter-spacing:-.5px; }
      .header p { color:#bfdbfe; margin:6px 0 0; font-size:13px; }
      .body { padding:32px 40px; }
      .field { margin-bottom:20px; }
      .label { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.08em; color:#6b7280; margin-bottom:4px; }
      .value { font-size:15px; color:#111827; font-weight:600; word-break:break-word; }
      .badge { display:inline-block; background:#dbeafe; color:#1d4ed8; font-size:11px; font-weight:700; padding:4px 10px; border-radius:99px; margin-top:4px; }
      .message-box { background:#f9fafb; border:1px solid #e5e7eb; border-radius:12px; padding:16px; font-size:14px; color:#374151; line-height:1.7; white-space:pre-wrap; }
      .footer { background:#f9fafb; border-top:1px solid #f3f4f6; padding:20px 40px; text-align:center; font-size:12px; color:#9ca3af; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="header">
        <h1>📬 New Contact Form Submission</h1>
        <p>Markertix International — Contact Form</p>
      </div>
      <div class="body">
        <div class="field">
          <div class="label">Full Name</div>
          <div class="value">${escapeHtml(data.name)}</div>
        </div>
        <div class="field">
          <div class="label">Email</div>
          <div class="value"><a href="mailto:${escapeHtml(data.email)}" style="color:#2563eb;">${escapeHtml(data.email)}</a></div>
        </div>
        ${data.phone ? `
        <div class="field">
          <div class="label">Phone</div>
          <div class="value">${escapeHtml(data.phone)}</div>
        </div>` : ""}
        <div class="field">
          <div class="label">Subject</div>
          <div class="value">${escapeHtml(data.subject)}</div>
        </div>
        ${data.service ? `
        <div class="field">
          <div class="label">Interested In</div>
          <div class="value"><span class="badge">${escapeHtml(data.service)}</span></div>
        </div>` : ""}
        <div class="field">
          <div class="label">Message</div>
          <div class="message-box">${escapeHtml(data.message)}</div>
        </div>
      </div>
      <div class="footer">
        This email was generated automatically from your website contact form.
      </div>
    </div>
  </body>
  </html>
  `;
}

/* ─────────────────────────────────────────
   HTML template — auto-reply TO the user
───────────────────────────────────────── */
function buildUserReplyEmail(data: ContactFormData): string {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: 'Segoe UI', Arial, sans-serif; background:#f3f4f6; margin:0; padding:0; }
      .wrapper { max-width:600px; margin:32px auto; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,.08); }
      .header { background:#1d4ed8; padding:32px 40px; }
      .header h1 { color:#fff; margin:0; font-size:22px; font-weight:800; }
      .header p { color:#bfdbfe; margin:6px 0 0; font-size:13px; }
      .body { padding:32px 40px; color:#374151; font-size:15px; line-height:1.7; }
      .body h2 { color:#111827; font-size:20px; margin-top:0; }
      .cta { display:inline-block; margin-top:24px; background:#2563eb; color:#fff; text-decoration:none; font-weight:700; font-size:14px; padding:12px 28px; border-radius:99px; }
      .footer { background:#f9fafb; border-top:1px solid #f3f4f6; padding:20px 40px; text-align:center; font-size:12px; color:#9ca3af; }
    </style>
  </head>
  <body>
    <div class="wrapper">
      <div class="header">
        <h1>✅ We Got Your Message!</h1>
        <p>Markertix International</p>
      </div>
      <div class="body">
        <h2>Hi ${escapeHtml(data.name)},</h2>
        <p>Thank you for reaching out to <strong>Markertix International</strong>. We've received your message and our team will get back to you within <strong>24 hours</strong>.</p>
        <p>Here's a quick summary of what you sent us:</p>
        <ul>
          <li><strong>Subject:</strong> ${escapeHtml(data.subject)}</li>
          ${data.service ? `<li><strong>Interested In:</strong> ${escapeHtml(data.service)}</li>` : ""}
        </ul>
        <p>In the meantime, feel free to explore our courses or follow us on social media.</p>
        <a href="https://markertix.com/courses" class="cta">Explore Courses →</a>
      </div>
      <div class="footer">
        Markertix International · Ali Business Complex, 3rd Floor, Office No. 5, Zulfiqarabad, Jutail, Gilgit<br/>
        +923172982093 · markertixinternational@gmail.com
      </div>
    </div>
  </body>
  </html>
  `;
}

/* ─────────────────────────────────────────
   Helper: escape HTML to prevent injection
───────────────────────────────────────── */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* ─────────────────────────────────────────
   Main send function
───────────────────────────────────────── */
export async function sendContactEmail(data: ContactFormData): Promise<void> {
  const fromAddress = `"Markertix International" <${process.env.SMTP_FROM}>`;

  // 1. Notify the company
  await transporter.sendMail({
    from: fromAddress,
    to: process.env.CONTACT_RECEIVER_EMAIL,
    replyTo: data.email,
    subject: `[Contact Form] ${data.subject}`,
    html: buildAdminEmail(data),
  });

  // 2. Auto-reply to the user
  await transporter.sendMail({
    from: fromAddress,
    to: data.email,
    subject: "We received your message — Markertix International",
    html: buildUserReplyEmail(data),
  });
}