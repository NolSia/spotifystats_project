import { Search, Bell, UserCircle } from 'lucide-react';

function Header() {
  return (
    <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-[#181818] p-5 shadow-[0_20px_80px_rgba(0,0,0,0.12)] sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-slate-400">Welcome back,</p>
        <h2 className="text-2xl font-semibold text-white">Your listening snapshot</h2>
      </div>

      <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            placeholder="Search artists, songs, playlists"
            className="w-full rounded-3xl border border-slate-800 bg-[#111111] py-3 pl-12 pr-4 text-sm text-slate-100 outline-none transition focus:border-[#1DB954] focus:ring-1 focus:ring-[#1DB954]/30"
          />
        </div>

        <button className="inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-slate-800 bg-[#111111] text-slate-300 transition hover:border-[#1DB954]/40 hover:text-white">
          <Bell className="h-5 w-5" />
        </button>

        <div className="inline-flex items-center gap-3 rounded-3xl border border-slate-800 bg-[#111111] px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1DB954]/10 text-[#1DB954]">
            <UserCircle className="h-6 w-6" />
          </div>
          <div className="text-left">
            <p className="text-sm text-slate-400">Premium</p>
            <p className="font-semibold text-white">Ava Harper</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
