import React, { useMemo, useState } from 'react';
import { simulateTournament } from '../services/api';
import { saveTournament } from '../utils/storage';

const options = [8, 16, 32];

const TournamentPanel = ({ teams }) => {
  const [size, setSize] = useState(8);
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const canSimulate = selected.length === size;
  const pool = useMemo(() => teams.slice(0, 40), [teams]);

  const toggleTeam = (id) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= size) return prev;
      return [...prev, id];
    });
  };

  const runTournament = async () => {
    setLoading(true);
    try {
      const data = await simulateTournament(selected);
      setResult(data);
      saveTournament({ ...data, createdAt: new Date().toISOString() });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="glass-card">
      <h2>Modo Torneo</h2>
      <div className="inline-controls">
        {options.map((value) => (
          <button
            key={value}
            className={size === value ? 'active' : ''}
            onClick={() => {
              setSize(value);
              setSelected([]);
              setResult(null);
            }}
          >
            {value} equipos
          </button>
        ))}
      </div>
      <p>Seleccionados: {selected.length}/{size}</p>
      <div className="team-grid">
        {pool.map((team) => (
          <button key={team.id} onClick={() => toggleTeam(team.id)} className={selected.includes(team.id) ? 'picked' : ''}>
            <img src={team.logo} alt={team.name} />
            <span>{team.name}</span>
          </button>
        ))}
      </div>
      <button disabled={!canSimulate || loading} onClick={runTournament}>{loading ? 'Simulando...' : 'Simular torneo'}</button>

      {result && (
        <div className="tournament-results">
          <h3>Campeón: {result.champion.name}</h3>
          <h4>Fase de grupos</h4>
          <div className="groups-wrap">
            {result.groupStage.map((group) => (
              <div key={group.groupName} className="glass-card small">
                <h4>{group.groupName}</h4>
                {group.standings.map((row) => (
                  <p key={row.team.id}>{row.team.name} · {row.points} pts · DG {row.gd}</p>
                ))}
              </div>
            ))}
          </div>

          <h4>Eliminatorias</h4>
          <div className="groups-wrap">
            {result.knockout.map((round) => (
              <div key={round.name} className="glass-card small">
                <h4>{round.name}</h4>
                {round.matches.map((match, index) => (
                  <p key={`${round.name}-${index}`}>
                    {match.homeTeam.name} {match.result.home}-{match.result.away} {match.awayTeam.name} ({match.decidedBy})
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default TournamentPanel;
