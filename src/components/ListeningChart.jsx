import {
  Chart as ChartJS,
  CategoryScale,
  Filler,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const data = {
  labels: ['12AM', '2AM', '4AM', '6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM', '10PM'],
  datasets: [
    {
      label: 'Listening Activity',
      data: [32, 25, 18, 40, 76, 98, 120, 110, 95, 80, 75, 60],
      borderColor: '#1DB954',
      backgroundColor: 'rgba(29, 185, 84, 0.16)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#1DB954',
      pointBorderColor: '#111827',
      pointRadius: 4,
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
      ticks: { color: '#94a3b8', maxRotation: 0, minRotation: 0 },
      grid: { display: false },
    },
    y: {
      ticks: { color: '#94a3b8' },
      grid: { color: 'rgba(148, 163, 184, 0.12)' },
    },
  },
};

function ListeningChart() {
  return (
    <section className="rounded-[28px] border border-slate-800 bg-[#181818] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.18)]">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Listening activity</p>
          <h3 className="text-xl font-semibold text-white">Hourly engagement</h3>
        </div>
        <span className="rounded-3xl bg-[#111111] px-4 py-2 text-sm text-slate-300">Last 24 hours</span>
      </div>
      <div className="h-[340px]">
        <Line options={options} data={data} />
      </div>
    </section>
  );
}

export default ListeningChart;
