import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Experience } from "@/components/sections/experience";
import { experiences } from "@/data/portfolio";

describe("Experience", () => {
  it("shows the section heading", () => {
    render(<Experience />);
    expect(
      screen.getByRole("heading", { name: "Career Journey" }),
    ).toBeInTheDocument();
  });

  it("renders every experience entry", () => {
    render(<Experience />);

    experiences.forEach((experience) => {
      expect(
        screen.getByRole("heading", { name: experience.role }),
      ).toBeInTheDocument();
      expect(screen.getByText(experience.company)).toBeInTheDocument();
      expect(screen.getByText(experience.period)).toBeInTheDocument();
    });
  });

  it("renders a section with the id experience", () => {
    const { container } = render(<Experience />);
    expect(container.querySelector("#experience")).toBeInTheDocument();
  });
});
