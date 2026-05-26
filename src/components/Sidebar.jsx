import { Home, BarChart3, TrendingUp, LayoutGrid, Settings } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: Home },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Trends', icon: TrendingUp },
  { label: 'Library', icon: LayoutGrid },
  { label: 'Settings', icon: Settings },
];

function Sidebar() {
  return (
    <aside className="hidden w-80 flex-col border-r border-slate-800 bg-[#131313] px-6 py-8 text-slate-100 lg:flex">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#1DB954]/10 text-[#1DB954]">
          <span className="text-lg font-semibold">S</span>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Spotify</p>
          <h1 className="text-xl font-semibold">Wrapped Analytics</h1>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className="flex w-full items-center gap-3 rounded-3xl border border-slate-800 bg-[#181818] px-4 py-3 text-left text-sm font-medium text-slate-200 transition hover:border-[#1DB954]/40 hover:bg-slate-900"
            >
              <Icon className="h-5 w-5 text-[#1DB954]" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-slate-800 bg-[#141414] p-5 text-sm text-slate-400">
        <p className="mb-3 font-semibold text-slate-100">Pro analytics</p>
        <p>Unlock deeper listening trends, weekly highlights, and custom alerts for your music habits.</p>
      </div>
    </aside>
  );
}

export default Sidebar;
