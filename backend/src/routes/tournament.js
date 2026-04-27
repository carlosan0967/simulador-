import { Router } from "express";
import { getTopDivisionTeams } from "../services/footballDataService.js";
import { runGroupStage } from "../services/tournamentService.js";
import { simulateMatch } from "../services/simulationEngine.js";

const router = Router();

const playKnockoutRound = (teams) => {
  const matches = [];
  const winners = [];

  for (let i = 0; i < teams.length; i += 2) {
    const homeTeam = teams[i];
    const awayTeam = teams[i + 1];
    let match = simulateMatch({ homeTeam, awayTeam });

    if (match.score.home === match.score.away) {
      const extraHome = Math.random() > 0.55 ? 1 : 0;
      const extraAway = extraHome ? 0 : (Math.random() > 0.5 ? 1 : 0);
      match.score.home += extraHome;
      match.score.away += extraAway;

      if (match.score.home === match.score.away) {
        if (Math.random() > 0.5) match.score.home += 1;
        else match.score.away += 1;
      }
    }

    const winner = match.score.home > match.score.away ? homeTeam : awayTeam;
    winners.push(winner);
    matches.push({ homeTeam, awayTeam, result: match.score, winner: winner.name });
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
  const names = ["Octavos", "Cuartos", "Semifinal", "Final"];
  let idx = Math.log2(current.length) - 1;

  while (current.length > 1) {
    const round = playKnockoutRound(current);
    knockout.push({ name: names[idx] || "Ronda", matches: round.matches });
    current = round.winners;
    idx += 1;
  }

  res.json({
    groupStage,
    knockout,
    champion: current[0]
  });
});

export default router;
