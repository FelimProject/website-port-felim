import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Reveal } from "@/components/sections/reveal";

describe("Reveal", () => {
  it("renders its children", () => {
    render(
      <Reveal>
        <p>Secret content</p>
      </Reveal>,
    );

    expect(screen.getByText("Secret content")).toBeInTheDocument();
  });

  it("forwards the className to the wrapper", () => {
    const { container } = render(
      <Reveal className="custom-wrapper">
        <p>Content</p>
      </Reveal>,
    );

    expect(container.firstChild).toHaveClass("custom-wrapper");
  });
});
