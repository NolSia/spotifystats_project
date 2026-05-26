const insights = [
  {
    title: 'Longest streak',
    value: '18 days',
    detail: 'Consecutive days with active listening sessions',
  },
  {
    title: 'Peak emotion',
    value: 'Chill vibes',
    detail: 'Most common mood in saved playlists',
  },
  {
    title: 'Discovery rate',
    value: '82%',
    detail: 'New artists found through recommendations',
  },
];

function InsightsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {insights.map((insight) => (
        <article key={insight.title} className="rounded-[28px] border border-slate-800 bg-[#181818] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{insight.title}</p>
          <h4 className="mt-3 text-3xl font-semibold text-white">{insight.value}</h4>
          <p className="mt-4 text-sm leading-6 text-slate-400">{insight.detail}</p>
        </article>
      ))}
    </div>
  );
}

export default InsightsCards;
