import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { waitFor } from "@testing-library/react";
import { useLeagueFetching } from "@/hooks/useLeagueFetching";
import * as api from "@/api/leagues";

// Properly mock the API module
vi.mock("@/api/leagues", () => ({
  fetchLeagues: vi.fn(),
  fetchLeagueBadge: vi.fn(),
}));

const fetchLeaguesMock = api.fetchLeagues as unknown as vi.Mock;
const fetchLeagueBadgeMock = api.fetchLeagueBadge as unknown as vi.Mock;

const leaguesMock = [
  { idLeague: "1", strLeague: "Test League", strSport: "Soccer" },
];
const badgeMock = { strBadge: "badge.png" };

describe("useLeagueFetching", () => {
  beforeEach(() => {
    fetchLeaguesMock.mockReset();
    fetchLeagueBadgeMock.mockReset();

    fetchLeaguesMock.mockResolvedValue(leaguesMock);
    fetchLeagueBadgeMock.mockResolvedValue(badgeMock);
  });

  it("fetches leagues and badges", async () => {
    const { result } = renderHook(() => useLeagueFetching());

    // Wait for leagues to be loaded
    await waitFor(() => {
      expect(result.current.leagues).toEqual(leaguesMock);
    });

    // Click on a league to fetch badge
    await act(async () => {
      await result.current.handleLeagueClick("1");
    });

    expect(result.current.selectedBadge).toBe("badge.png");
  });

  it("caches badges to avoid repeated fetches", async () => {
    const { result } = renderHook(() => useLeagueFetching());
    await waitFor(() => {
      expect(result.current.leagues).toEqual(leaguesMock);
    });

    // First fetch
    await act(async () => {
      await result.current.handleLeagueClick("1");
    });
    expect(fetchLeagueBadgeMock).toHaveBeenCalledTimes(1);

    // Second fetch for the same league should use cache
    await act(async () => {
      await result.current.handleLeagueClick("1");
    });
    expect(fetchLeagueBadgeMock).toHaveBeenCalledTimes(1);
  });
});
