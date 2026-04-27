const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const poissonSample = (lambda) => {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  while (p > L) {
    k += 1;
    p *= Math.random();
  }
  return Math.max(0, k - 1);
};

const buildMinuteEvents = (homeGoals, awayGoals) => {
  const events = [];
  const goalMinutes = () => Array.from({ length: Math.floor(Math.random() * 3) + 1 }, () => Math.floor(Math.random() * 90) + 1);

  goalMinutes().forEach((m) => events.push({ minute: m, type: "yellow", side: Math.random() > 0.5 ? "home" : "away", text: "Tarjeta amarilla" }));

  for (let i = 0; i < homeGoals; i += 1) {
    events.push({ minute: Math.floor(Math.random() * 90) + 1, type: "goal", side: "home", text: "¡Gol local!" });
  }
  for (let i = 0; i < awayGoals; i += 1) {
    events.push({ minute: Math.floor(Math.random() * 90) + 1, type: "goal", side: "away", text: "¡Gol visitante!" });
  }

  events.sort((a, b) => a.minute - b.minute);
  return events;
};

export const simulateMatch = ({ homeTeam, awayTeam }) => {
  const home = homeTeam.stats;
  const away = awayTeam.stats;

  // Fórmula base: pondera ataque propio vs defensa rival + forma + ventaja local.
  const homeExpected = clamp(
    0.2 + home.avgGoalsFor * 0.45 + (home.attack - away.defense) * 0.01 + home.form * 0.004 + 0.22,
    0.2,
    3.8
  );
  const awayExpected = clamp(
    0.15 + away.avgGoalsFor * 0.45 + (away.attack - home.defense) * 0.009 + away.form * 0.0038,
    0.15,
    3.3
  );

  const homeGoals = poissonSample(homeExpected);
  const awayGoals = poissonSample(awayExpected);

  const basePossession = clamp(50 + (home.form - away.form) * 0.2 + Math.random() * 6 - 3, 35, 65);
  const homeShotsOnTarget = clamp(Math.round(homeExpected * 3 + Math.random() * 4), 1, 14);
  const awayShotsOnTarget = clamp(Math.round(awayExpected * 3 + Math.random() * 4), 1, 14);

  const homeWinProb = clamp(45 + (homeExpected - awayExpected) * 14, 15, 80);
  const awayWinProb = clamp(35 + (awayExpected - homeExpected) * 12, 10, 75);
  const drawProb = clamp(100 - homeWinProb - awayWinProb, 10, 35);

  const events = buildMinuteEvents(homeGoals, awayGoals);

  return {
    score: {
      home: homeGoals,
      away: awayGoals
    },
    probabilities: {
      homeWin: Math.round(homeWinProb),
      draw: Math.round(drawProb),
      awayWin: Math.round(awayWinProb)
    },
    stats: {
      possession: {
        home: Math.round(basePossession),
        away: Math.round(100 - basePossession)
      },
      shotsOnTarget: {
        home: homeShotsOnTarget,
        away: awayShotsOnTarget
      },
      fouls: {
        home: Math.round(8 + Math.random() * 10),
        away: Math.round(8 + Math.random() * 10)
      },
      cards: {
        home: Math.round(Math.random() * 3),
        away: Math.round(Math.random() * 3)
      }
    },
    events,
    generatedAt: new Date().toISOString()
  };
};
