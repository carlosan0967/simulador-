const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

export const generateGroups = (teams, groupSize = 4) => {
  const shuffled = shuffle(teams);
  const groups = [];
  for (let i = 0; i < shuffled.length; i += groupSize) {
    groups.push(shuffled.slice(i, i + groupSize));
  }
  return groups.map((group, index) => ({
    groupName: `Grupo ${String.fromCharCode(65 + index)}`,
    teams: group
  }));
};

export const createKnockoutBracket = (qualifiedTeams) => {
  const rounds = [];
  let current = shuffle(qualifiedTeams);
  let roundName = current.length === 16 ? "Octavos" : current.length === 8 ? "Cuartos" : current.length === 4 ? "Semifinal" : "Final";

  while (current.length >= 2) {
    const matches = [];
    for (let i = 0; i < current.length; i += 2) {
      matches.push({ home: current[i], away: current[i + 1], winner: null, result: null });
    }
    rounds.push({ name: roundName, matches });
    current = Array.from({ length: Math.floor(current.length / 2) }, (_, i) => ({ id: `W-${roundName}-${i}`, name: "Por definir" }));
    roundName = current.length === 8 ? "Cuartos" : current.length === 4 ? "Semifinal" : current.length === 2 ? "Final" : "Campeón";
  }

  return rounds;
};
