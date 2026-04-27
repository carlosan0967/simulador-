import React from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const StatsCharts = ({ result, homeTeam, awayTeam }) => {
  if (!result) return null;

  const barData = {
    labels: ['Tiros a puerta', 'Faltas', 'Tarjetas'],
    datasets: [
      {
        label: homeTeam.name,
        data: [result.stats.shotsOnTarget.home, result.stats.fouls.home, result.stats.cards.home],
        backgroundColor: '#00f5ff88'
      },
      {
        label: awayTeam.name,
        data: [result.stats.shotsOnTarget.away, result.stats.fouls.away, result.stats.cards.away],
        backgroundColor: '#ab47ff88'
      }
    ]
  };

  const doughnutData = {
    labels: [homeTeam.name, awayTeam.name],
    datasets: [
      {
        data: [result.stats.possession.home, result.stats.possession.away],
        backgroundColor: ['#00f5ff', '#ab47ff']
      }
    ]
  };

  return (
    <div className="charts-grid">
      <div className="glass-card"><Doughnut data={doughnutData} /></div>
      <div className="glass-card"><Bar data={barData} /></div>
    </div>
  );
};

export default StatsCharts;
