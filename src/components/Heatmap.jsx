const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const intensity = [
  [1, 2, 3, 4, 4, 3, 2],
  [2, 3, 4, 5, 4, 3, 2],
  [2, 4, 5, 5, 4, 3, 3],
  [3, 4, 5, 5, 4, 3, 2],
  [3, 4, 5, 5, 5, 4, 3],
  [2, 3, 4, 5, 4, 3, 2],
  [1, 2, 3, 4, 4, 3, 1],
];

const levelClasses = [
  'bg-slate-700',
  'bg-slate-600',
  'bg-[#1DB954]/25',
  'bg-[#1DB954]/45',
  'bg-[#1DB954]/75',
];

function Heatmap() {
  return (
    <section className="rounded-[28px] border border-slate-800 bg-[#181818] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.18)]">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Weekly heatmap</p>
          <h3 className="text-xl font-semibold text-white">Listening peaks</h3>
        </div>
        <div className="rounded-3xl bg-[#111111] px-4 py-2 text-sm text-slate-300">Daily intensity</div>
      </div>

      <div className="grid gap-4">
        {days.map((day, index) => (
          <div key={day} className="grid grid-cols-[60px_repeat(7,1fr)] items-center gap-3">
            <span className="text-sm font-medium text-slate-300">{day}</span>
            {intensity[index].map((level, idx) => (
              <div
                key={`${day}-${idx}`}
                className={`h-9 rounded-2xl border border-slate-800 ${levelClasses[level - 1]}`}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between text-sm text-slate-400">
        <p>Lowest activity</p>
        <p>Peak listening window: 10AM – 2PM</p>
      </div>
    </section>
  );
}

export default Heatmap;
