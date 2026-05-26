import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const data = {
  labels: ['Drake', 'Billie Eilish', 'The Weeknd', 'Dua Lipa', 'Doja Cat', 'Adele'],
  datasets: [
    {
      label: 'Streams',
      data: [92, 84, 77, 68, 54, 41],
      backgroundColor: '#1DB954',
      borderRadius: 16,
      barThickness: 22,
    },
  ],
};

const options = {
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#111827',
      titleColor: '#fff',
      bodyColor: '#d1d5db',
      borderColor: '#334155',
      borderWidth: 1,
    },
  },
  scales: {
    x: {
      ticks: { color: '#94a3b8', font: { size: 12 } },
      grid: { display: false },
    },
    y: {
      ticks: { color: '#94a3b8', stepSize: 20 },
      grid: { color: 'rgba(148, 163, 184, 0.12)' },
    },
  },
};

function TopArtistsChart() {
  return (
    <section className="rounded-[28px] border border-slate-800 bg-[#181818] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.18)]">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Top artists</p>
          <h3 className="text-xl font-semibold text-white">Most streamed this month</h3>
        </div>
        <span className="rounded-3xl bg-[#1DB954]/10 px-4 py-2 text-sm font-medium text-[#1DB954]">Live insights</span>
      </div>
      <div className="h-[320px]">
        <Bar options={options} data={data} />
      </div>
    </section>
  );
}

export default TopArtistsChart;
