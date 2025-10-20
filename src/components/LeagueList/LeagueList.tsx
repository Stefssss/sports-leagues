import React from "react";
import type { League } from "../../api/leagues";
import { LeagueCard } from "../LeagueCard/LeagueCard";
import "./LeagueList.scss";

interface Props {
  leagues: League[];
  onLeagueClick: (idLeague: string) => void;
}

export const LeagueList: React.FC<Props> = ({ leagues, onLeagueClick }) => {
  if (!leagues || leagues.length === 0) {
    return <div className="league-list league-list--empty">No leagues found.</div>;
  }

  return (
    <div className="league-list">
      {leagues.map((l) => (
        <LeagueCard key={l.idLeague} league={l} onClick={() => onLeagueClick(l.idLeague)} />
      ))}
    </div>
  );
};
