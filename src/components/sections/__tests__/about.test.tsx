import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { About } from "@/components/sections/about";
import { profile } from "@/data/portfolio";

describe("About", () => {
  it("shows the section heading", () => {
    render(<About />);
    expect(
      screen.getByRole("heading", { name: "A little story about me" }),
    ).toBeInTheDocument();
  });

  it("shows the profile description", () => {
    render(<About />);
    expect(screen.getByText(profile.description)).toBeInTheDocument();
  });

  it("shows the location and the availability", () => {
    render(<About />);
    expect(screen.getByText(profile.location)).toBeInTheDocument();
    expect(
      screen.getByText("Open to roles in Indonesia, Singapore & Malaysia"),
    ).toBeInTheDocument();
  });

  it("renders a section with the id about", () => {
    const { container } = render(<About />);
    expect(container.querySelector("#about")).toBeInTheDocument();
  });
});
