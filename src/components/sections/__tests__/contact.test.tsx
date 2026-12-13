import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Contact } from "@/components/sections/contact";
import { contactLinks } from "@/data/portfolio";

describe("Contact", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ ok: true }),
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the form with name, email, and message fields", () => {
    render(<Contact />);

    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("shows the contact links", () => {
    render(<Contact />);

    contactLinks.forEach((link) => {
      expect(screen.getByText(link.value)).toBeInTheDocument();
    });
  });

  it("links to the LinkedIn profile", () => {
    render(<Contact />);

    const linkedin = screen.getByRole("link", { name: /Felim Lim/ });
    expect(linkedin).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/felim-%E6%9E%97-9b9704276/",
    );
    expect(linkedin).toHaveAttribute("target", "_blank");
  });

  it("shows validation errors when an empty form is submitted", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(screen.getByText("Name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email is required.")).toBeInTheDocument();
    expect(screen.getByText("Message is required.")).toBeInTheDocument();
  });

  it("rejects an invalid email format", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText("Email"), "not-an-email");
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      screen.getByText("That email format is not valid."),
    ).toBeInTheDocument();
  });

  it("submits a valid form and shows the confirmation", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText("Name"), "Felim");
    await user.type(screen.getByLabelText("Email"), "felim@mail.com");
    await user.type(screen.getByLabelText("Message"), "Hi, I need help.");
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      await screen.findByText("Message sent successfully!"),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });

  it("posts the form data to the contact API", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText("Name"), "Felim");
    await user.type(screen.getByLabelText("Email"), "felim@mail.com");
    await user.type(screen.getByLabelText("Message"), "Hi, I need help.");
    await user.click(screen.getByRole("button", { name: "Send message" }));

    await screen.findByText("Message sent successfully!");

    expect(fetch).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({ method: "POST" }),
    );
    const body = (fetch as unknown as ReturnType<typeof vi.fn>).mock.calls[0][1]
      .body as string;
    expect(JSON.parse(body)).toEqual({
      name: "Felim",
      email: "felim@mail.com",
      message: "Hi, I need help.",
    });
  });

  it("shows an error message when sending fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ error: "Could not send the message." }),
      }),
    );

    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText("Name"), "Felim");
    await user.type(screen.getByLabelText("Email"), "felim@mail.com");
    await user.type(screen.getByLabelText("Message"), "Hi, I need help.");
    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      await screen.findByText("Could not send the message."),
    ).toBeInTheDocument();
  });

  it("clears the error once the field is edited", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getByText("Name is required.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Name"), "F");

    expect(screen.queryByText("Name is required.")).not.toBeInTheDocument();
  });

  it("renders a section with the id contact", () => {
    const { container } = render(<Contact />);
    expect(container.querySelector("#contact")).toBeInTheDocument();
  });
});
