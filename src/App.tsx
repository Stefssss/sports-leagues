import { useCallback, useEffect, useRef, useState } from "react";
import { SearchBar } from "./components/SearchBar/SearchBar";
import { SportFilter } from "./components/SportFilter/SportFilter";
import { LeagueList } from "./components/LeagueList/LeagueList";
import { LeagueBadge } from "./components/LeagueBadge/LeagueBadge";
import { fetchLeagues, fetchLeagueBadge, type League } from "./api/leagues";
import "./App.scss";
import { Modal } from "./components/Modal/Modal";
import { useDebounce } from "./hooks/useDebounce";

function App() {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [filtered, setFiltered] = useState<League[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [sport, setSport] = useState("");
  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);

  const badgeCache = useRef<Map<string, string>>(new Map());

  const search = useDebounce({ value: inputValue });

  useEffect(() => {
    const load = async () => {
      const data = await fetchLeagues();
      setLeagues(data);
      setFiltered(data);
    };
    load();
  }, []);

  useEffect(() => {
    let list = leagues;
    if (search) {
      list = list.filter((l) =>
        l.strLeague.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (sport) {
      list = list.filter((l) => l.strSport === sport);
    }
    setFiltered(list);
  }, [search, sport, leagues]);

  const handleLeagueClick = async (idLeague: string) => {
    if (badgeCache.current.has(idLeague)) {
      const cachedUrl = badgeCache.current.get(idLeague);
      setSelectedBadge(cachedUrl!);
      return;
    }

    const details = await fetchLeagueBadge(idLeague);
    const badgeUrl = details.strBadge;

    badgeCache.current.set(idLeague, badgeUrl);
    setSelectedBadge(badgeUrl);
  };

  const closeModal = useCallback(() => {
    setSelectedBadge(null);
  }, []);

  const sports = Array.from(new Set(leagues.map((l) => l.strSport))).sort();

  return (
    <div className="app">
      <h1 className="app__title">Sports Leagues</h1>
      <div className="app__filters">
        <SearchBar value={inputValue} onChange={setInputValue} />
        <SportFilter value={sport} onChange={setSport} sports={sports} />
      </div>
      <LeagueList leagues={filtered} onLeagueClick={handleLeagueClick} />
      {selectedBadge && (
        <Modal onClose={closeModal}>
          <LeagueBadge badgeUrl={selectedBadge} />
        </Modal>
      )}
    </div>
  );
}

export default App;
