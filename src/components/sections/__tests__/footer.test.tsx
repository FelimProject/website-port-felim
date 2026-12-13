import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Footer } from "@/components/sections/footer";
import { profile } from "@/data/portfolio";

describe("Footer", () => {
  it("shows the name and the current year", () => {
    render(<Footer />);

    expect(screen.getAllByText(profile.name).length).toBeGreaterThan(0);
    expect(
      screen.getByText(
        `© ${new Date().getFullYear()} ${profile.name}. Built with Next.js + Tailwind CSS.`,
      ),
    ).toBeInTheDocument();
  });

  it("shows the social links", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/",
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      profile.linkedin,
    );
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute(
      "href",
      `mailto:${profile.email}`,
    );
  });
});
