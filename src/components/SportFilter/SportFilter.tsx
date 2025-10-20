import React from "react";
import "./SportFilter.scss";

interface Props {
  value: string;
  onChange: (value: string) => void;
  sports: string[];
}

export const SportFilter: React.FC<Props> = ({ value, onChange, sports }) => {
  return (
    <div className="sport-filter">
      <select
        className="sport-filter__select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All</option>
        {sports.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
};
