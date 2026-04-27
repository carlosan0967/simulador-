import "dotenv/config";
import express from "express";
import cors from "cors";

import teamsRouter from "./routes/teams.js";
import simulationRouter from "./routes/simulation.js";
import tournamentRouter from "./routes/tournament.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "simulador-futbol-backend" });
});

app.use("/api/teams", teamsRouter);
app.use("/api/simulation", simulationRouter);
app.use("/api/tournament", tournamentRouter);

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});
