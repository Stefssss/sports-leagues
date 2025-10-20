import React from "react";
import "./SearchBar.scss";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: React.FC<Props> = ({ value, onChange }) => {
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
