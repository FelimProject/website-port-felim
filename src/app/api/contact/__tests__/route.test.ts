import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/contact/route";

const sendContactEmail = vi.fn();

vi.mock("@/lib/smtp", () => ({
  sendContactEmail: (...args: unknown[]) => sendContactEmail(...args),
}));

function body(payload: unknown) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

describe("POST /api/contact", () => {
  beforeEach(() => {
    sendContactEmail.mockReset();
    sendContactEmail.mockResolvedValue({ messageId: "id" });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sends the message and returns ok", async () => {
    const response = await POST(
      body({ name: "Budi", email: "budi@mail.com", message: "Halo!" }),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
    expect(sendContactEmail).toHaveBeenCalledWith({
      name: "Budi",
      email: "budi@mail.com",
      message: "Halo!",
    });
  });

  it("rejects missing fields", async () => {
    const response = await POST(body({ name: "  ", email: "", message: "" }));

    expect(response.status).toBe(400);
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("rejects an invalid email format", async () => {
    const response = await POST(
      body({ name: "Budi", email: "not-an-email", message: "Halo!" }),
    );

    expect(response.status).toBe(400);
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("returns 500 when the mail fails to send", async () => {
    sendContactEmail.mockRejectedValue(new Error("smtp down"));
    vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await POST(
      body({ name: "Budi", email: "budi@mail.com", message: "Halo!" }),
    );

    expect(response.status).toBe(500);
  });
});
