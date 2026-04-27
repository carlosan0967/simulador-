import { Router } from "express";
import { getTopDivisionTeams } from "../services/footballDataService.js";
import { runGroupStage } from "../services/tournamentService.js";
import { simulateMatch } from "../services/simulationEngine.js";

const router = Router();

const getRoundName = (teamCount) => {
  if (teamCount === 16) return "Octavos";
  if (teamCount === 8) return "Cuartos";
  if (teamCount === 4) return "Semifinal";
  return "Final";
};

const playKnockoutRound = (teams) => {
  const matches = [];
  const winners = [];

  for (let i = 0; i < teams.length; i += 2) {
    const homeTeam = teams[i];
    const awayTeam = teams[i + 1];
    const match = simulateMatch({ homeTeam, awayTeam });
    let finalHome = match.score.home;
    let finalAway = match.score.away;
    let decidedBy = "90 minutos";

    // Desempate básico: prórroga y luego penales.
    if (finalHome === finalAway) {
      const extraHome = Math.random() > 0.6 ? 1 : 0;
      const extraAway = extraHome ? 0 : (Math.random() > 0.55 ? 1 : 0);
      finalHome += extraHome;
      finalAway += extraAway;
      decidedBy = "Prórroga";

      if (finalHome === finalAway) {
        const penaltiesHome = 3 + Math.floor(Math.random() * 3);
        const penaltiesAway = penaltiesHome + (Math.random() > 0.5 ? 1 : -1);
        if (penaltiesHome > penaltiesAway) finalHome += 1;
        else finalAway += 1;
        decidedBy = "Penales";
      }
    }

    const winner = finalHome > finalAway ? homeTeam : awayTeam;
    winners.push(winner);

    matches.push({
      homeTeam,
      awayTeam,
      result: { home: finalHome, away: finalAway },
      winner: winner.name,
      decidedBy,
      events: match.events,
      probabilities: match.probabilities
    });
  }

  return { matches, winners };
};

router.post("/simulate", async (req, res) => {
  const { teamIds } = req.body;
  const teams = await getTopDivisionTeams();
  const selected = teams.filter((team) => teamIds.includes(team.id)).slice(0, 32);

  if (![8, 16, 32].includes(selected.length)) {
    return res.status(400).json({ message: "Selecciona 8, 16 o 32 equipos." });
  }

  const groupStage = runGroupStage(selected);
  const qualified = groupStage.flatMap((group) => group.standings.slice(0, 2).map((row) => row.team));

  const knockout = [];
  let current = qualified;

  while (current.length > 1) {
    const round = playKnockoutRound(current);
    knockout.push({ name: getRoundName(current.length), matches: round.matches });
    current = round.winners;
  }

  res.json({
    groupStage,
    knockout,
    champion: current[0]
  });
});

export default router;
