import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

describe("Input", () => {
  it("renders with a placeholder", () => {
    render(<Input placeholder="Full name" />);
    expect(screen.getByPlaceholderText("Full name")).toBeInTheDocument();
  });

  it("passes the typed value to onChange", async () => {
    const user = userEvent.setup();
    let value = "";

    render(
      <Input
        aria-label="Email"
        onChange={(event) => {
          value = event.target.value;
        }}
      />,
    );

    await user.type(screen.getByLabelText("Email"), "felim@mail.com");
    expect(value).toBe("felim@mail.com");
  });

  it("marks the field as aria-invalid", () => {
    render(<Input aria-label="Email" aria-invalid />);
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });
});

describe("Textarea", () => {
  it("renders with an accessible label", () => {
    render(<Textarea aria-label="Message" />);
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("passes the typed value to onChange", async () => {
    const user = userEvent.setup();
    let value = "";

    render(
      <Textarea
        aria-label="Message"
        onChange={(event) => {
          value = event.target.value;
        }}
      />,
    );

    await user.type(screen.getByLabelText("Message"), "Hello");
    expect(value).toBe("Hello");
  });
});
