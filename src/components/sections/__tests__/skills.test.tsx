import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Skills } from "@/components/sections/skills";
import { skills } from "@/data/portfolio";
import { techIcons } from "@/lib/tech-icons";

describe("Skills", () => {
  it("shows a tab per category", () => {
    render(<Skills />);

    expect(screen.getByRole("tab", { name: "Frontend" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Backend" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Tools" })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "AI" })).toBeInTheDocument();
  });

  it("shows the AI prompting skills in the AI tab", async () => {
    const user = userEvent.setup();
    render(<Skills />);

    await user.click(screen.getByRole("tab", { name: "AI" }));

    const aiSkills = skills.filter((s) => s.category === "AI");
    expect(aiSkills.length).toBeGreaterThan(0);
    aiSkills.forEach((skill) => {
      expect(screen.getAllByText(skill.name).length).toBeGreaterThan(0);
    });
  });

  it("renders an icon for every skill", () => {
    const { container } = render(<Skills />);

    skills.forEach((skill) => {
      expect(techIcons[skill.name]).toBeDefined();
    });

    expect(container.querySelectorAll("svg").length).toBeGreaterThan(0);
  });

  it("shows the Frontend skills by default", () => {
    render(<Skills />);

    const frontendSkills = skills.filter((s) => s.category === "Frontend");
    frontendSkills.forEach((skill) => {
      // A skill name appears in the tab panel and in the badge list below.
      expect(screen.getAllByText(skill.name).length).toBeGreaterThan(0);
    });
  });

  it("switches categories when another tab is clicked", async () => {
    const user = userEvent.setup();
    render(<Skills />);

    await user.click(screen.getByRole("tab", { name: "Backend" }));

    const backendSkills = skills.filter((s) => s.category === "Backend");
    backendSkills.forEach((skill) => {
      expect(screen.getAllByText(skill.name).length).toBeGreaterThan(0);
    });
  });

  it("exposes the level of each skill as a progress bar", () => {
    render(<Skills />);

    const bar = screen.getByRole("progressbar", { name: "React" });
    expect(bar).toHaveAttribute("aria-valuenow", "92");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
  });

  it("renders a section with the id skills", () => {
    const { container } = render(<Skills />);
    expect(container.querySelector("#skills")).toBeInTheDocument();
  });
});
