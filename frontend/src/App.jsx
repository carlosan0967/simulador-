import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import TeamSelector from './components/TeamSelector';
import LiveTimeline from './components/LiveTimeline';
import StatsCharts from './components/StatsCharts';
import TournamentPanel from './components/TournamentPanel';
import { fetchTeams, simulateMatch } from './services/api';
import { getSimulationHistory, saveSimulation } from './utils/storage';

const App = () => {
  const [teams, setTeams] = useState([]);
  const [homeId, setHomeId] = useState(null);
  const [awayId, setAwayId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [history, setHistory] = useState(getSimulationHistory());
  const [dark, setDark] = useState(true);

  useEffect(() => {
    fetchTeams().then(setTeams);
  }, []);

  useEffect(() => {
    document.body.className = dark ? 'theme-dark' : 'theme-light';
  }, [dark]);

  const homeTeam = useMemo(() => teams.find((t) => t.id === homeId), [teams, homeId]);
  const awayTeam = useMemo(() => teams.find((t) => t.id === awayId), [teams, awayId]);

  const onSimulate = async () => {
    if (!homeId || !awayId || homeId === awayId) return;
    setLoading(true);
    try {
      const response = await simulateMatch(homeId, awayId);
      setData(response);
      const record = {
        createdAt: new Date().toISOString(),
        homeTeam: response.homeTeam.name,
        awayTeam: response.awayTeam.name,
        score: response.simulation.score
      };
      saveSimulation(record);
      setHistory(getSimulationHistory());
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="app-shell">
      <header>
        <h1>⚽ Simulador Europeo Futurista</h1>
        <button onClick={() => setDark((v) => !v)}>{dark ? 'Modo claro' : 'Modo oscuro'}</button>
      </header>

      <section className="selectors-grid">
        <TeamSelector label="Equipo local" value={homeId} onChange={setHomeId} teams={teams} />
        <TeamSelector label="Equipo visitante" value={awayId} onChange={setAwayId} teams={teams} />
      </section>

      <motion.button whileTap={{ scale: 0.96 }} whileHover={{ scale: 1.03 }} onClick={onSimulate} disabled={loading} className="simulate-btn">
        {loading ? 'Simulando...' : 'Simular partido'}
      </motion.button>

      {data && (
        <section className="results-grid">
          <div className="glass-card scoreboard">
            <h2>{data.homeTeam.name} {data.simulation.score.home} - {data.simulation.score.away} {data.awayTeam.name}</h2>
            <p>Probabilidades: {data.simulation.probabilities.homeWin}% / {data.simulation.probabilities.draw}% / {data.simulation.probabilities.awayWin}%</p>
          </div>

          <LiveTimeline events={data.simulation.events} />
          <StatsCharts result={data.simulation} homeTeam={homeTeam} awayTeam={awayTeam} />

          <div className="glass-card">
            <h3>Historial real / fallback</h3>
            {data.history.map((item, idx) => (
              <p key={idx}>{item.date} · {item.home} {item.score} {item.away}</p>
            ))}
          </div>
        </section>
      )}

      <TournamentPanel teams={teams} />

      <section className="glass-card">
        <h2>Simulaciones guardadas</h2>
        {history.map((entry, idx) => (
          <p key={idx}>{entry.homeTeam} {entry.score.home}-{entry.score.away} {entry.awayTeam}</p>
        ))}
      </section>
    </main>
  );
};

export default App;
