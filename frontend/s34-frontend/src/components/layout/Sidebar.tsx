interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const navigationSections = [
  {
    title: "Command Center",
    items: [
      { name: "Dashboard", icon: "▣" },
    ],
  },
  {
  title: "Disaster Intelligence",
  items: [
    { name: "Disaster Map", icon: "◉" },
    { name: "Priority Zones", icon: "◆" },
    { name: "AI Analysis", icon: "✦" },
    { name: "Upload Imagery", icon: "↑" },
  ],
},
  {
  title: "Response Operations",
  items: [
    { name: "Infrastructure", icon: "▦" },
    { name: "Verification", icon: "✓" },
    { name: "Mission Planner", icon: "→" },
  ],
},
  {
    title: "Decision Support",
    items: [
      { name: "Reports", icon: "▤" },
    ],
  },
];

function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-white/[0.08] bg-[#11100f] text-white">

      {/* =====================================================
          BRAND
      ===================================================== */}

      <div className="border-b border-white/[0.08] px-5 py-5">

        <div className="flex items-center gap-3">

          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#f97316] text-lg font-black text-black shadow-[0_0_25px_rgba(249,115,22,0.18)]">
            V

            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#11100f] bg-green-400" />
          </div>

          <div>

            <h1 className="text-[17px] font-bold tracking-[0.04em]">
              VisionResQ
            </h1>

            <p className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-white/35">
              Disaster Intelligence
            </p>

          </div>

        </div>

      </div>


      {/* =====================================================
          NAVIGATION
      ===================================================== */}

      <nav className="flex-1 overflow-y-auto px-3 py-5">

        {navigationSections.map((section) => (

          <div
            key={section.title}
            className="mb-6"
          >

            <p className="mb-2 px-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/25">
              {section.title}
            </p>

            <div className="space-y-1">

              {section.items.map((item) => {

                const active = activePage === item.name;

                return (

                  <button
                    key={item.name}
                    onClick={() => onNavigate(item.name)}
                    className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition-all duration-200 ${
                      active
                        ? "bg-[#f97316] text-black shadow-[0_4px_18px_rgba(249,115,22,0.12)]"
                        : "text-white/55 hover:bg-white/[0.045] hover:text-white"
                    }`}
                  >

                    {/* Active indicator */}

                    {active && (
                      <span className="absolute left-0 h-5 w-0.5 rounded-full bg-white/80" />
                    )}


                    {/* Icon */}

                    <span
                      className={`flex h-5 w-5 items-center justify-center text-sm ${
                        active
                          ? "text-black"
                          : "text-white/35 group-hover:text-orange-400"
                      }`}
                    >
                      {item.icon}
                    </span>


                    {/* Navigation text */}

                    <span className="font-medium">
                      {item.name}
                    </span>

                  </button>

                );
              })}

            </div>

          </div>

        ))}

      </nav>


      {/* =====================================================
          SYSTEM STATUS
      ===================================================== */}

      <div className="border-t border-white/[0.08] p-3">

        <div className="rounded-xl border border-green-400/10 bg-green-400/[0.025] p-3">

          <div className="flex items-center gap-2">

            <span className="relative flex h-2 w-2">

              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />

            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-green-400">
              System Operational
            </span>

          </div>

          <p className="mt-1.5 pl-4 text-[9px] leading-4 text-white/30">
            VisionResQ services are ready for disaster analysis
          </p>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;