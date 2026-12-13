import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Navbar } from "@/components/sections/navbar";
import { navTabs } from "@/data/portfolio";

describe("Navbar", () => {
  it("renders every navigation tab label", () => {
    render(<Navbar />);

    navTabs.forEach((tab) => {
      expect(
        screen.getAllByRole("button", { name: tab.label }).length,
      ).toBeGreaterThan(0);
    });
  });

  it("renders the Hire Me call to action", () => {
    render(<Navbar />);
    expect(
      screen.getByRole("button", { name: "Hire Me" }),
    ).toBeInTheDocument();
  });

  it("opens and closes the mobile menu", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const toggle = screen.getByRole("button", { name: "Open menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);

    expect(
      screen.getByRole("button", { name: "Close menu" }),
    ).toHaveAttribute("aria-expanded", "true");
  });

  it("closes the mobile menu after picking a tab", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.click(screen.getAllByRole("button", { name: "Skills" })[0]);

    expect(
      screen.getByRole("button", { name: "Open menu" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("scrolls to the target section when a tab is clicked", async () => {
    const user = userEvent.setup();
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;

    const section = document.createElement("section");
    section.id = "skills";
    document.body.appendChild(section);

    render(<Navbar />);
    await user.click(screen.getAllByRole("button", { name: "Skills" })[0]);

    expect(scrollIntoView).toHaveBeenCalled();

    section.remove();
  });
});
