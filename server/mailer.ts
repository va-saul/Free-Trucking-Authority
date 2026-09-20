import nodemailer from "nodemailer";
import type { SubmissionRecord } from "./store.js";

const SITE_NAME = process.env.SITE_NAME || "Free Trucking Authority";
const NOTIFY_TO = process.env.NOTIFY_EMAIL || "";
const FROM = process.env.SMTP_FROM || process.env.SMTP_USER || "";

function transport() {
  if (!process.env.SMTP_HOST) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
}

function esc(s: unknown) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

function summaryTable(rec: SubmissionRecord) {
  const rows = Object.entries(rec.summary)
    .map(([k, v]) => `<tr><td style="padding:6px 10px;color:#666;border-bottom:1px solid #eee">${esc(k)}</td><td style="padding:6px 10px;font-weight:bold;border-bottom:1px solid #eee">${esc(v)}</td></tr>`)
    .join("");
  return `<table style="border-collapse:collapse;width:100%;font-size:14px">${rows}</table>`;
}

export async function notifySubmission(rec: SubmissionRecord) {
  const t = transport();
  if (!t) return;

  const c = rec.contact;
  const subjectBase = `[${rec.reference}] ${rec.serviceLabel} – ${c.firstName} ${c.lastName}`;

  // 1) Internal notification
  if (NOTIFY_TO) {
    await t.sendMail({
      from: FROM,
      to: NOTIFY_TO,
      replyTo: c.email,
      subject: `New ${subjectBase}`,
      html: `
        <h2 style="margin:0 0 4px">New ${esc(rec.serviceLabel)} request</h2>
        <p style="margin:0 0 16px;color:#666">Reference <b>${esc(rec.reference)}</b> · ${esc(new Date(rec.createdAt).toLocaleString("en-US"))}</p>
        <p><b>${esc(c.firstName)} ${esc(c.lastName)}</b><br>${esc(c.email)}<br>${esc(c.phone)}</p>
        ${summaryTable(rec)}
        <details style="margin-top:16px"><summary>Raw data</summary><pre style="font-size:12px;background:#f6f6f6;padding:10px;overflow:auto">${esc(JSON.stringify(rec.data, null, 2))}</pre></details>
      `,
    });
  }

  // 2) Customer confirmation
  await t.sendMail({
    from: FROM,
    to: c.email,
    subject: `We received your ${rec.serviceLabel} request (${rec.reference})`,
    html: `
      <p>Hi ${esc(c.firstName)},</p>
      <p>Thanks for choosing ${esc(SITE_NAME)}. We've received your <b>${esc(rec.serviceLabel)}</b> request and a filing specialist will review it shortly.</p>
      <p>Your reference number is <b style="font-size:18px">${esc(rec.reference)}</b>. Keep it handy – you can check your status any time on our website using this number and your email address.</p>
      <h3 style="margin-bottom:4px">What you told us</h3>
      ${summaryTable(rec)}
      <h3 style="margin-bottom:4px">What happens next</h3>
      <ol>
        <li>A specialist reviews your information and contacts you if anything is missing.</li>
        <li>We send you a secure payment link for the filing fee.</li>
        <li>Your filing is submitted and you receive confirmation documents by email.</li>
      </ol>
      <p style="color:#666;font-size:12px">${esc(SITE_NAME)} is a private third-party provider and is not affiliated with the USDOT or FMCSA.</p>
    `,
  });
}
