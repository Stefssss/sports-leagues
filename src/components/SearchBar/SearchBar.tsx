import "./SearchBar.scss";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: Props) => {
  return (
    <div className="search-bar">
      <input
        id="league-search"
        className="search-bar__input"
        type="text"
        placeholder="Search leagues..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};
