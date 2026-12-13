import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Projects } from "@/components/sections/projects";
import { projects } from "@/data/portfolio";

describe("Projects", () => {
  it("shows every project with the All filter", () => {
    render(<Projects />);

    projects.forEach((project) => {
      expect(
        screen.getByRole("heading", { name: project.title }),
      ).toBeInTheDocument();
    });
  });

  it("filters the projects by category", async () => {
    const user = userEvent.setup();
    render(<Projects />);

    await user.click(screen.getByRole("tab", { name: "E-Commerce" }));

    const ecommerce = projects.filter((p) => p.category === "E-Commerce");
    ecommerce.forEach((project) => {
      expect(
        screen.getByRole("heading", { name: project.title }),
      ).toBeInTheDocument();
    });

    const others = projects.filter((p) => p.category !== "E-Commerce");
    others.forEach((project) => {
      expect(
        screen.queryByRole("heading", { name: project.title }),
      ).not.toBeInTheDocument();
    });
  });

  it("shows the thumbnail image of a project", () => {
    render(<Projects />);

    const image = screen.getByAltText(`Screenshot of ${projects[0].title}`);
    expect(image).toHaveAttribute("src", projects[0].image);
  });

  it("shows a demo and a repo link for every project", () => {
    render(<Projects />);

    expect(screen.getAllByRole("link", { name: "Demo" })).toHaveLength(
      projects.length,
    );
    expect(screen.getAllByRole("link", { name: "Repo" })).toHaveLength(
      projects.length,
    );
  });

  it("renders a section with the id projects", () => {
    const { container } = render(<Projects />);
    expect(container.querySelector("#projects")).toBeInTheDocument();
  });
});
