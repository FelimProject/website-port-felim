import nodemailer from "nodemailer";

/**
 * Lazy Gmail SMTP transporter.
 *
 * Credentials come from environment variables so nothing secret ends up in
 * the bundle:
 *   SMTP_HOST   (default: smtp.gmail.com)
 *   SMTP_PORT   (default: 465)
 *   SMTP_USER   (the Gmail account that sends the mail)
 *   SMTP_PASS   (the Google App Password)
 */
export function getTransporter() {
  const host = process.env.SMTP_HOST ?? "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT ?? 465);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error(
      "SMTP_USER and SMTP_PASS must be set to send contact messages.",
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

/**
 * Sends a contact form message to the site owner.
 *
 * The sender's name and email are included in the body so it is obvious who
 * wrote in, and the visitor's address is set as `replyTo` so replying to the
 * notification goes straight back to them.
 */
export async function sendContactEmail({
  name,
  email,
  message,
}: ContactMessage) {
  const transporter = getTransporter();
  const from = process.env.SMTP_USER!;
  const to = process.env.MAIL_TO ?? from;

  const subject = `New portfolio message from ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <h2>New portfolio message</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <hr />
    <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
  `;

  return transporter.sendMail({
    from: `"Portfolio Contact" <${from}>`,
    to,
    replyTo: email,
    subject,
    text,
    html,
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
