const albums = [
  { title: 'Midnight Vibes', artist: 'Luna Sky', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80' },
  { title: 'Echoes', artist: 'Neon Forest', cover: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=400&q=80' },
  { title: 'Dreamwave', artist: 'Skyline Duo', cover: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80' },
  { title: 'Night Shift', artist: 'Nova Pulse', cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80' },
];

function RecentlyPlayed() {
  return (
    <section className="rounded-[28px] border border-slate-800 bg-[#181818] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.18)]">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Recently played</p>
          <h3 className="text-xl font-semibold text-white">Your latest albums</h3>
        </div>
        <button className="rounded-full border border-slate-800 bg-[#111111] px-4 py-2 text-sm text-slate-300 transition hover:border-[#1DB954]/40 hover:text-white">
          View all
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {albums.map((album) => (
          <article key={album.title} className="min-w-[220px] rounded-[24px] border border-slate-800 bg-[#111111] p-4 shadow-[0_20px_40px_rgba(0,0,0,0.18)] transition hover:-translate-y-1">
            <div className="h-52 overflow-hidden rounded-3xl bg-slate-900">
              <img src={album.cover} alt={album.title} className="h-full w-full object-cover" />
            </div>
            <div className="mt-4 space-y-1">
              <p className="text-base font-semibold text-white">{album.title}</p>
              <p className="text-sm text-slate-400">{album.artist}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default RecentlyPlayed;
