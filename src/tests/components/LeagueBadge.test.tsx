import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LeagueBadge } from "@/components/LeagueBadge/LeagueBadge";

describe("LeagueBadge", () => {
  it("renders the badge image with correct src and alt", () => {
    render(<LeagueBadge badgeUrl="test-url.png" />);
    const img = screen.getByAltText("League badge") as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain("test-url.png");
  });
});
