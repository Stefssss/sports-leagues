import "./LeagueBadge.scss";

interface Props {
  badgeUrl: string;
}

export const LeagueBadge = ({ badgeUrl }: Props) => {
  return (
    <div className="league-badge">
      <img src={badgeUrl} alt="League badge" className="league-badge__img" />
    </div>
  );
};
