import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Hero } from "@/components/sections/hero";
import { profile } from "@/data/portfolio";

describe("Hero", () => {
  it("shows the name and the role", () => {
    render(<Hero />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      profile.name,
    );
    expect(screen.getByText(profile.role)).toBeInTheDocument();
  });

  it("shows the profile photo with an alt text", () => {
    render(<Hero />);

    const image = screen.getByAltText(`Profile photo of ${profile.name}`);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", profile.avatar);
  });

  it("shows the call to action links", () => {
    render(<Hero />);

    expect(
      screen.getByRole("link", { name: "Get in touch" }),
    ).toHaveAttribute("href", "#contact");
    expect(screen.getByRole("link", { name: "View projects" })).toHaveAttribute(
      "href",
      "#projects",
    );
  });

  it("shows the quick facts", () => {
    render(<Hero />);

    profile.quickFacts.forEach((fact) => {
      expect(screen.getByText(fact.label)).toBeInTheDocument();
      expect(screen.getByText(fact.value)).toBeInTheDocument();
    });
  });

  it("renders a section with the id profile", () => {
    const { container } = render(<Hero />);
    expect(container.querySelector("#profile")).toBeInTheDocument();
  });
});
