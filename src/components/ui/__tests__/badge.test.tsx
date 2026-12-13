import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Badge } from "@/components/ui/badge";

describe("Badge", () => {
  it("renders its content", () => {
    render(<Badge>React</Badge>);
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("applies the secondary variant", () => {
    render(<Badge variant="secondary">Next.js</Badge>);
    expect(screen.getByText("Next.js").className).toContain("bg-secondary");
  });

  it("accepts extra class names", () => {
    render(<Badge className="custom-class">TypeScript</Badge>);
    expect(screen.getByText("TypeScript").className).toContain("custom-class");
  });

  it("renders as a different element when asChild is used", () => {
    render(
      <Badge asChild>
        <span data-testid="child">Node.js</span>
      </Badge>,
    );
    expect(screen.getByTestId("child")).toHaveTextContent("Node.js");
  });
});
