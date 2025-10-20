import React from "react";
import type { League } from "../../api/leagues";
import "./LeagueCard.scss";

interface Props {
  league: League;
  onClick: () => void;
}

export const LeagueCard: React.FC<Props> = ({ league, onClick }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <article
      className="league-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="league-card__body">
        <h3 className="league-card__name">{league.strLeague}</h3>
        <p className="league-card__sport">{league.strSport}</p>
        {league.strLeagueAlternate && (
          <p className="league-card__alt">{league.strLeagueAlternate}</p>
        )}
      </div>
    </article>
  );
};
