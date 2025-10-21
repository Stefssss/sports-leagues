import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { useFiltering } from "@/hooks/useFiltering";

function TestComp({ leagues }: any) {
  const { filtered } = useFiltering({ leagues });
  return (
    <ul>
      {filtered.map((l: any) => (
        <li key={l.idLeague}>{l.strLeague}</li>
      ))}
    </ul>
  );
}

describe("useFiltering", () => {
  const leagues = [
    { idLeague: "1", strLeague: "Alpha", strSport: "Soccer" },
    { idLeague: "2", strLeague: "Beta", strSport: "Basketball" },
  ];

  it("filters by search and sport", () => {
    const { rerender } = render(<TestComp leagues={leagues} search="Alpha" sport="" />);
    expect(screen.getByText(/Alpha/i)).toBeInTheDocument();
    rerender(<TestComp leagues={leagues} search="" sport="Basketball" />);
    expect(screen.getByText(/Beta/i)).toBeInTheDocument();
  });
});
