import { Router } from "express";
import { getTopDivisionTeams } from "../services/footballDataService.js";

const router = Router();

router.get("/", async (_req, res) => {
  const teams = await getTopDivisionTeams();
  res.json({ teams });
});

export default router;
