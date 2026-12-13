import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { Experience } from "@/components/sections/experience";
import { experiences } from "@/data/portfolio";

describe("Experience", () => {
  beforeEach(() => {
    render(<Experience />);
  });

  it("shows the section heading", () => {
    expect(
      screen.getByRole("heading", { name: "Career Journey" }),
    ).toBeInTheDocument();
  });

  it("groups every role under its own company", () => {
    experiences.forEach((experience) => {
      const card = screen
        .getByRole("heading", { name: experience.company })
        .closest<HTMLElement>("[data-slot='card']");

      expect(card).not.toBeNull();

      const scope = within(card!);
      expect(scope.getAllByRole("heading", { level: 4 })).toHaveLength(
        experience.roles.length,
      );

      experience.roles.forEach((role) => {
        expect(scope.getByRole("heading", { name: role.role })).toBeInTheDocument();
        expect(scope.getByText(role.period)).toBeInTheDocument();
      });
    });
  });

  it("renders a section with the id experience", () => {
    expect(document.querySelector("#experience")).toBeInTheDocument();
  });
});
