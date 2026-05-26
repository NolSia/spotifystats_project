function StatCard({ icon: Icon, label, value, trend, trendLabel }) {
  return (
    <div className="rounded-[28px] border border-slate-800 bg-[#181818] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
      <div className="flex items-center justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#1DB954]/10 text-[#1DB954]">
          <Icon className="h-6 w-6" />
        </div>
        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-400">
          {trendLabel}
        </span>
      </div>

      <div className="mt-8">
        <p className="text-3xl font-semibold text-white">{value}</p>
        <p className="mt-2 text-sm text-slate-400">{label}</p>
      </div>

      <p className="mt-5 text-sm text-slate-400">
        <span className="font-semibold text-[#1DB954]">{trend}</span> vs last week
      </p>
    </div>
  );
}

export default StatCard;
