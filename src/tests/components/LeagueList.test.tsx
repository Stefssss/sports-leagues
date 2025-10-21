import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LeagueList } from "@/components/LeagueList/LeagueList";

const leagues = [
  { idLeague: "1", strLeague: "League A", strSport: "Soccer", strLeagueAlternate: "" },
  { idLeague: "2", strLeague: "League B", strSport: "Basketball", strLeagueAlternate: "" },
];

describe("LeagueList", () => {
  it("renders list of leagues", () => {
    render(<LeagueList leagues={leagues} onLeagueClick={() => {}} />);
    expect(screen.getByText("League A")).toBeInTheDocument();
    expect(screen.getByText("League B")).toBeInTheDocument();
  });

  it("shows message when no leagues", () => {
    render(<LeagueList leagues={[]} onLeagueClick={() => {}} />);
    expect(screen.getByText("No leagues found.")).toBeInTheDocument();
  });

  it("triggers onLeagueClick when card clicked", () => {
    const handleClick = vi.fn();
    render(<LeagueList leagues={leagues} onLeagueClick={handleClick} />);
    fireEvent.click(screen.getByText("League A"));
    expect(handleClick).toHaveBeenCalledWith("1");
  });
});
