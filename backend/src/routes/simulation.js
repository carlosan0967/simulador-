import { Router } from "express";
import { getHeadToHeadMatches, getTopDivisionTeams } from "../services/footballDataService.js";
import { simulateMatch } from "../services/simulationEngine.js";

const router = Router();

router.post("/match", async (req, res) => {
  const { homeTeamId, awayTeamId } = req.body;
  const teams = await getTopDivisionTeams();
  const homeTeam = teams.find((team) => team.id === homeTeamId);
  const awayTeam = teams.find((team) => team.id === awayTeamId);

  if (!homeTeam || !awayTeam || homeTeam.id === awayTeam.id) {
    return res.status(400).json({ message: "Equipos inválidos para simular" });
  }

  const simulation = simulateMatch({ homeTeam, awayTeam });
  const history = await getHeadToHeadMatches(homeTeam.id, awayTeam.id);

  return res.json({
    homeTeam,
    awayTeam,
    simulation,
    history
  });
});

export default router;
