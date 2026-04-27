import { mockTeams, TOP_LEAGUES } from "../data/mockTeams.js";

const API_BASE_URL = "https://v3.football.api-sports.io";
const LEAGUE_IDS = {
  "Premier League": 39,
  "La Liga": 140,
  Bundesliga: 78,
  "Serie A": 135,
  "Ligue 1": 61
};

const hasExternalApi = Boolean(process.env.FOOTBALL_API_KEY);

const enrichTeamStats = (team) => ({
  ...team,
  stats: team.stats || {
    attack: 70 + Math.round(Math.random() * 20),
    defense: 70 + Math.round(Math.random() * 20),
    form: 65 + Math.round(Math.random() * 25),
    avgGoalsFor: Number((1 + Math.random() * 1.5).toFixed(2)),
    avgGoalsAgainst: Number((0.7 + Math.random() * 1.2).toFixed(2))
  }
});

const normalizeApiTeam = (team, leagueName) => ({
  id: team.team.id,
  name: team.team.name,
  logo: team.team.logo,
  league: leagueName
});

export const getTopDivisionTeams = async () => {
  if (!hasExternalApi) {
    return mockTeams.map(enrichTeamStats);
  }

  const headers = {
    "x-apisports-key": process.env.FOOTBALL_API_KEY
  };

  try {
    const season = process.env.FOOTBALL_SEASON || "2025";
    const all = await Promise.all(
      Object.entries(LEAGUE_IDS).map(async ([leagueName, leagueId]) => {
        const res = await fetch(`${API_BASE_URL}/teams?league=${leagueId}&season=${season}`, { headers });
        if (!res.ok) throw new Error(`Fallo en API para ${leagueName}`);
        const data = await res.json();
        return (data.response || []).map((item) => normalizeApiTeam(item, leagueName));
      })
    );

    return all.flat().map(enrichTeamStats);
  } catch (error) {
    console.warn("Usando datos simulados por error de API:", error.message);
    return mockTeams.map(enrichTeamStats);
  }
};

export const getHeadToHeadMatches = async (homeId, awayId) => {
  if (!hasExternalApi) {
    return [
      { date: "2025-12-01", home: "Equipo A", away: "Equipo B", score: "2-1" },
      { date: "2025-06-12", home: "Equipo B", away: "Equipo A", score: "1-1" },
      { date: "2025-02-02", home: "Equipo A", away: "Equipo B", score: "0-1" }
    ];
  }

  try {
    const headers = { "x-apisports-key": process.env.FOOTBALL_API_KEY };
    const res = await fetch(`${API_BASE_URL}/fixtures/headtohead?h2h=${homeId}-${awayId}&last=5`, { headers });
    if (!res.ok) throw new Error("No se pudo cargar historial");
    const data = await res.json();
    return (data.response || []).map((game) => ({
      date: game.fixture.date.slice(0, 10),
      home: game.teams.home.name,
      away: game.teams.away.name,
      score: `${game.goals.home}-${game.goals.away}`
    }));
  } catch (error) {
    return [];
  }
};

export { TOP_LEAGUES };
