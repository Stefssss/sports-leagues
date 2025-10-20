import { SearchBar } from "./components/SearchBar/SearchBar";
import { SportFilter } from "./components/SportFilter/SportFilter";
import { LeagueList } from "./components/LeagueList/LeagueList";
import { LeagueBadge } from "./components/LeagueBadge/LeagueBadge";
import { useLeagueFetching } from "./hooks/useLeagueFetching";
import { useFiltering } from "./hooks/useFiltering";
import { Modal } from "./components/Modal/Modal";
import { Loader } from "./components/Loader/Loader";
import "./App.scss";

function App() {
  const {
    sports,
    leagues,
    selectedBadge,
    isLoadingBadge,
    handleLeagueClick,
    closeModal,
  } = useLeagueFetching();

  const { filtered, inputValue, setInputValue, sport, setSport } = useFiltering(
    { leagues }
  );

  return (
    <div className="app">
      <h1 className="app__title">Sports Leagues</h1>
      <div className="app__filters">
        <SearchBar value={inputValue} onChange={setInputValue} />
        <SportFilter value={sport} onChange={setSport} sports={sports} />
      </div>
      <LeagueList leagues={filtered} onLeagueClick={handleLeagueClick} />

      {(selectedBadge !== null || isLoadingBadge) && (
        <Modal onClose={closeModal}>
          {selectedBadge ? (
            <LeagueBadge badgeUrl={selectedBadge} />
          ) : (
            <Loader />
          )}
        </Modal>
      )}
    </div>
  );
}

export default App;
