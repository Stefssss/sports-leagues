import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LeagueCard } from "@/components/LeagueCard/LeagueCard";

const mockLeague = {
  idLeague: "123",
  strLeague: "Premier League",
  strSport: "Soccer",
  strLeagueAlternate: "English League",
};

describe("LeagueCard", () => {
  it("renders league info", () => {
    render(<LeagueCard league={mockLeague} onClick={() => {}} />);
    expect(screen.getByText("Premier League")).toBeInTheDocument();
    expect(screen.getByText("Soccer")).toBeInTheDocument();
    expect(screen.getByText("English League")).toBeInTheDocument();
  });

  it("calls onClick when clicked or Enter/Space pressed", () => {
    const handleClick = vi.fn();
    render(<LeagueCard league={mockLeague} onClick={handleClick} />);

    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" });
    expect(handleClick).toHaveBeenCalledTimes(2);

    fireEvent.keyDown(screen.getByRole("button"), { key: " " });
    expect(handleClick).toHaveBeenCalledTimes(3);
  });
});
