import { generateGroups } from "./bracketGenerator.js";
import { simulateMatch } from "./simulationEngine.js";

const initStanding = (team) => ({
  team,
  points: 0,
  gf: 0,
  ga: 0,
  gd: 0,
  played: 0
});

export const runGroupStage = (teams) => {
  const groups = generateGroups(teams, 4);

  const tableByGroup = groups.map(({ groupName, teams: groupTeams }) => {
    const standings = groupTeams.map(initStanding);
    const matches = [];

    for (let i = 0; i < groupTeams.length; i += 1) {
      for (let j = i + 1; j < groupTeams.length; j += 1) {
        const result = simulateMatch({ homeTeam: groupTeams[i], awayTeam: groupTeams[j] });
        matches.push({
          home: groupTeams[i].name,
          away: groupTeams[j].name,
          score: `${result.score.home}-${result.score.away}`
        });

        const homeRow = standings.find((row) => row.team.id === groupTeams[i].id);
        const awayRow = standings.find((row) => row.team.id === groupTeams[j].id);

        homeRow.played += 1;
        awayRow.played += 1;
        homeRow.gf += result.score.home;
        homeRow.ga += result.score.away;
        awayRow.gf += result.score.away;
        awayRow.ga += result.score.home;

        if (result.score.home > result.score.away) {
          homeRow.points += 3;
        } else if (result.score.home < result.score.away) {
          awayRow.points += 3;
        } else {
          homeRow.points += 1;
          awayRow.points += 1;
        }
      }
    }

    standings.forEach((row) => {
      row.gd = row.gf - row.ga;
    });

    standings.sort((a, b) => b.points - a.points || b.gd - a.gd || b.gf - a.gf);

    return {
      groupName,
      matches,
      standings
    };
  });

  return tableByGroup;
};
