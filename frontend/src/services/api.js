import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api'
});

export const fetchTeams = async () => {
  const { data } = await api.get('/teams');
  return data.teams;
};

export const simulateMatch = async (homeTeamId, awayTeamId) => {
  const { data } = await api.post('/simulation/match', { homeTeamId, awayTeamId });
  return data;
};

export const simulateTournament = async (teamIds) => {
  const { data } = await api.post('/tournament/simulate', { teamIds });
  return data;
};
