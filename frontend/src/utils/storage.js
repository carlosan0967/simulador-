const KEY = 'simulador-history-v1';
const TOURNAMENT_KEY = 'simulador-tournaments-v1';

export const saveSimulation = (simulation) => {
  const history = JSON.parse(localStorage.getItem(KEY) || '[]');
  history.unshift(simulation);
  localStorage.setItem(KEY, JSON.stringify(history.slice(0, 20)));
};

export const getSimulationHistory = () => JSON.parse(localStorage.getItem(KEY) || '[]');

export const saveTournament = (tournament) => {
  const history = JSON.parse(localStorage.getItem(TOURNAMENT_KEY) || '[]');
  history.unshift(tournament);
  localStorage.setItem(TOURNAMENT_KEY, JSON.stringify(history.slice(0, 10)));
};

export const getTournamentHistory = () => JSON.parse(localStorage.getItem(TOURNAMENT_KEY) || '[]');
