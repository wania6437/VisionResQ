function Topbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 bg-[#11100f] px-6 text-white">

      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
          Emergency Operations
        </p>

        <h2 className="mt-1 text-sm font-semibold">
          Disaster Response Command
        </h2>
      </div>

      <div className="flex items-center gap-4">

        <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 md:flex">
          <span className="text-white/35">⌕</span>

          <input
            type="text"
            placeholder="Search zones..."
            className="w-40 bg-transparent text-xs text-white outline-none placeholder:text-white/25"
          />
        </div>

        <div className="flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/5 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-green-400" />

          <span className="text-[10px] font-medium uppercase tracking-wider text-green-400">
            Live
          </span>
        </div>

        <button className="rounded-lg p-2 text-white/50 hover:bg-white/5 hover:text-white">
          🔔
        </button>

        <div className="flex items-center gap-2 border-l border-white/10 pl-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/15 text-xs font-bold text-orange-400">
            R
          </div>

          <div className="hidden sm:block">
            <p className="text-xs font-medium">
              Responder
            </p>

            <p className="text-[9px] text-white/30">
              Command Access
            </p>
          </div>

          <span className="text-white/30">⌄</span>
        </div>

      </div>
    </header>
  );
}

export default Topbar;