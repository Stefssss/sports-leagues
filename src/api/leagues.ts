import axios from "axios";

const API_BASE = "https://www.thesportsdb.com/api/v1/json/3";

export interface League {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate: string;
}

export interface LeagueDetails {
  strBadge: string;
  strDescriptionEN: string;
}

export const fetchLeagues = async (): Promise<League[]> => {
  const res = await axios.get(`${API_BASE}/all_leagues.php`);
  return res.data.leagues;
};

export const fetchLeagueBadge = async (idLeague: string): Promise<LeagueDetails> => {
  const res = await axios.get(`${API_BASE}/lookupleague.php?id=${idLeague}`);
  return res.data.leagues[0];
};
