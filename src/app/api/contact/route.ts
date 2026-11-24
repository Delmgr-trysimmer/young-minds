// app/api/contact/route.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import sg from "@sendgrid/mail";

export const runtime = "nodejs";

const apiKey = process.env.SENDGRID_API_KEY
const MAIL_TO = (process.env.MAIL_TO || "contact@thinkfwdconsulting.com")
  .split(",")
  .map((s) => s.trim());
const MAIL_CC = (process.env.MAIL_CC || "info@socialhi5.com")
  .split(",")
  .map((s) => s.trim());

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\-.\s\d]{7,20}$/;
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function bad(msg: string, code = 400) {
  return NextResponse.json({ error: msg }, { status: code });
}

export async function POST(req: NextRequest) {
  try {
    // Reject non-form bodies
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return bad("Expected multipart/form-data.");
    }

    const form = await req.formData();

    // Honeypot check (if filled, likely a bot)
    const hp = (form.get("hp_field") as string) || "";
    if (hp) return bad("Blocked.", 422);

    const firstName = String(form.get("firstName") || "").trim();
    const lastName = String(form.get("lastName") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const company = String(form.get("company") || "").trim();
    const position = String(form.get("position") || "").trim();
    const experience = String(form.get("experience") || "").trim();
    const serviceType = String(form.get("serviceType") || "").trim(); // 'resume' | 'hire'
    const message = String(form.get("message") || "").trim();
    const resume = form.get("resume") as File | null;

    // server-side validation (mirror client)
    if (!serviceType) return bad("Please select a service type.");
    if (!firstName) return bad("First name is required.");
    if (!lastName) return bad("Last name is required.");
    if (!email || !EMAIL_RE.test(email))
      return bad("A valid email is required.");
    if (!phone || !PHONE_RE.test(phone))
      return bad("A valid phone number is required.");
    if (!message || message.length < 10)
      return bad("Please provide a longer message.");

    let attachments: any[] | undefined;
    if (serviceType === "resume") {
      if (!resume) return bad("Resume file is required for job applications.");
      if (resume.size > MAX_FILE_BYTES) return bad("Max file size is 10MB.");
      // MIME may be blank for some browsers; we still proceed if filename ext ok
      if (resume.type && !ALLOWED_MIME.has(resume.type)) {
        return bad("Allowed resume formats: PDF, DOC, DOCX.");
      }
      const buf = Buffer.from(await resume.arrayBuffer());
      attachments = [
        {
          content: buf.toString("base64"),
          filename: resume.name,
          type: resume.type || undefined,
          disposition: "attachment",
        },
      ];
    }

    if (!apiKey) {
      return bad("Email service is not configured.", 500);
    }
    sg.setApiKey(apiKey);

    const subject =
      serviceType === "resume"
        ? `Resume Submission: ${firstName} ${lastName}`
        : `Hiring Request: ${firstName} ${lastName}`;

    const html = `
      <h2>${subject}</h2>
      <p><strong>Service Type:</strong> ${serviceType}</p>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      ${company ? `<p><strong>Company:</strong> ${company}</p>` : ""}
      ${position ? `<p><strong>Position:</strong> ${position}</p>` : ""}
      ${experience ? `<p><strong>Experience:</strong> ${experience}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap">${message.replace(/</g, "&lt;")}</p>
    `;

    await sg.send({
      to: MAIL_TO,
      cc: MAIL_CC,
      from: {
        email: process.env.MAIL_FROM || "info@socialhi5.com",
        name: process.env.MAIL_FROM_NAME || "Think Forward Website Contact",
      },
      replyTo: email,
      subject,
      html,
      attachments,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Send error:", err?.response?.body || err);
    const msg =
      err?.response?.body?.errors?.[0]?.message ||
      err?.message ||
      "Failed to send email.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
