import React from 'react';

const TeamSelector = ({ label, value, onChange, teams }) => {
  return (
    <div className="glass-card selector">
      <label>{label}</label>
      <select value={value || ''} onChange={(e) => onChange(Number(e.target.value))}>
        <option value="">Selecciona equipo</option>
        {teams.map((team) => (
          <option key={team.id} value={team.id}>
            {team.name} · {team.league}
          </option>
        ))}
      </select>
      {value && (
        <div className="team-preview">
          <img src={teams.find((t) => t.id === value)?.logo} alt="logo" />
          <span>{teams.find((t) => t.id === value)?.name}</span>
        </div>
      )}
    </div>
  );
};

export default TeamSelector;
