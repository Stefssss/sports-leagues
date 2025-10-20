import React from "react";
import "./LeagueBadge.scss";

interface Props {
  badgeUrl: string;
}

export const LeagueBadge: React.FC<Props> = ({ badgeUrl }) => {
  return (
    <div className="league-badge">
      <img src={badgeUrl} alt="League badge" className="league-badge__img" />
    </div>
  );
};
