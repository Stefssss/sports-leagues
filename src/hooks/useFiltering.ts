import { useState, useEffect } from "react";
import { useDebounce } from "./useDebounce";
import { type League } from "../api/leagues";


interface FilteringProps {
  leagues: League[];
}

export const useFiltering = ({ leagues }: FilteringProps) => {
  const [filtered, setFiltered] = useState<League[]>(leagues);
  const [inputValue, setInputValue] = useState("");
  const [sport, setSport] = useState("");

  const search = useDebounce<string>({ value: inputValue });

  useEffect(() => {
    setFiltered(leagues);
  }, [leagues]);

  useEffect(() => {
    const filteredList = leagues.filter((league) => {
      const passesSearch =
        !search ||
        league.strLeague.toLowerCase().includes(search.toLowerCase());

      const passesSport = !sport || league.strSport === sport;

      return passesSearch && passesSport;
    });

    setFiltered(filteredList);
  }, [search, sport, leagues]);

  return {
    filtered,
    inputValue,
    sport,
    setInputValue,
    setSport,
  };
};
