import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ['Pop', 'R&B', 'Hip-Hop', 'Indie', 'Electronic'],
  datasets: [
    {
      data: [34, 22, 18, 14, 12],
      backgroundColor: ['#1DB954', '#22d3ee', '#f97316', '#9d7cff', '#818cf8'],
      borderWidth: 0,
    },
  ],
};

const options = {
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: { color: '#94a3b8', padding: 16, usePointStyle: true },
    },
    tooltip: {
      backgroundColor: '#111827',
      titleColor: '#fff',
      bodyColor: '#d1d5db',
      borderColor: '#334155',
      borderWidth: 1,
    },
  },
};

function GenreChart() {
  return (
    <section className="rounded-[28px] border border-slate-800 bg-[#181818] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.18)]">
      <div className="mb-5">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Genre share</p>
        <h3 className="text-xl font-semibold text-white">Your top genres</h3>
      </div>
      <div className="h-[320px]">
        <Doughnut data={data} options={options} />
      </div>
    </section>
  );
}

export default GenreChart;
