import { sendContactEmail } from "@/lib/smtp";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, message } = (payload ?? {}) as Record<string, unknown>;

  const nameValue = typeof name === "string" ? name.trim() : "";
  const emailValue = typeof email === "string" ? email.trim() : "";
  const messageValue = typeof message === "string" ? message.trim() : "";

  if (!nameValue || !emailValue || !messageValue) {
    return Response.json(
      { error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(emailValue)) {
    return Response.json(
      { error: "That email format is not valid." },
      { status: 400 },
    );
  }

  try {
    await sendContactEmail({
      name: nameValue,
      email: emailValue,
      message: messageValue,
    });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return Response.json(
      { error: "Could not send the message. Please try again later." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}
