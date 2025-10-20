import { useState, useEffect, useCallback, useRef } from "react";
import { fetchLeagues, fetchLeagueBadge, type League } from "../api/leagues";

export const useLeagueFetching = () => {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);
  const [isLoadingBadge, setIsLoadingBadge] = useState(false);
  
  const badgeCache = useRef<Map<string, string>>(new Map());

  useEffect(() => {
    const load = async () => {
      const data = await fetchLeagues();
      setLeagues(data);
    };
    console.log(1)
    load();
  }, []);

  const handleLeagueClick = useCallback(async (idLeague: string) => {
    if (badgeCache.current.has(idLeague)) {
      const cachedUrl = badgeCache.current.get(idLeague);
      setSelectedBadge(cachedUrl!);
      return;
    }

    setIsLoadingBadge(true);
    try {
      const details = await fetchLeagueBadge(idLeague);
      const badgeUrl = details.strBadge;

      badgeCache.current.set(idLeague, badgeUrl);
      setSelectedBadge(badgeUrl);
    } catch (error) {
      console.error("Failed to fetch league badge:", error);
      setSelectedBadge(null);
    } finally {
      setIsLoadingBadge(false);
    }
  }, []);

  const closeModal = useCallback(() => {
    setSelectedBadge(null);
  }, []);

  const sports = Array.from(new Set(leagues.map((l) => l.strSport))).sort();

  return {
    leagues,
    selectedBadge,
    isLoadingBadge,
    handleLeagueClick,
    closeModal,
    sports,
  };
};
