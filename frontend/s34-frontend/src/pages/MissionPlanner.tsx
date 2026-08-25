import { useState } from "react";

type Mission = {
  id: string;
  team: string;
  vehicle: string;
  destination: string;
  target: string;
  eta: string;
  priority: "Critical" | "High" | "Medium";
  status: "Recommended" | "Assigned" | "En route";
};

function MissionPlanner() {
  const [missions, setMissions] = useState<Mission[]>([
    {
      id: "MIS-001",
      team: "Team A",
      vehicle: "Ambulance",
      destination: "Zone 03 → Hospital 2",
      target: "Trapped victims",
      eta: "12 min",
      priority: "Critical",
      status: "Recommended",
    },
    {
      id: "MIS-002",
      team: "Team B",
      vehicle: "Rescue Team",
      destination: "Zone 01 → Shelter",
      target: "Affected population",
      eta: "18 min",
      priority: "High",
      status: "Assigned",
    },
    {
      id: "MIS-003",
      team: "Team C",
      vehicle: "Fire & Rescue",
      destination: "Zone 04",
      target: "Trapped victims",
      eta: "9 min",
      priority: "Critical",
      status: "En route",
    },
  ]);

  const updateMission = (id: string, status: Mission["status"]) => {
    setMissions((current) =>
      current.map((mission) =>
        mission.id === id
          ? { ...mission, status }
          : mission
      )
    );
  };

  return (
    <main className="min-h-screen bg-[#080b0e] text-white">

      {/* HEADER */}
      <section className="border-b border-white/[0.07] px-6 py-7 lg:px-8">

        <p className="text-[8px] font-bold uppercase tracking-[.25em] text-orange-400">
          Response Operations
        </p>

        <h1 className="mt-2 text-3xl font-black tracking-tight">
          Mission Planner
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-white/40">
          Review response recommendations and coordinate emergency
          missions across affected areas.
        </p>

      </section>

      {/* CONTENT */}
      <section className="p-6 lg:p-8">

        <div className="mx-auto max-w-[1400px]">

          {/* SUMMARY */}
          <div className="grid gap-4 sm:grid-cols-3">

            <SummaryCard
              label="Critical missions"
              value={
                missions.filter(
                  (mission) => mission.priority === "Critical"
                ).length
              }
            />

            <SummaryCard
              label="Assigned"
              value={
                missions.filter(
                  (mission) => mission.status === "Assigned"
                ).length
              }
            />

            <SummaryCard
              label="En route"
              value={
                missions.filter(
                  (mission) => mission.status === "En route"
                ).length
              }
            />

          </div>

          {/* MISSIONS */}
          <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025]">

            <div className="border-b border-white/[0.07] px-5 py-4">

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Active Response Missions
              </p>

              <h2 className="mt-1 text-sm font-bold">
                Mission recommendations
              </h2>

            </div>

            <div className="divide-y divide-white/[0.06]">

              {missions.map((mission) => (

                <div
                  key={mission.id}
                  className="p-5 transition hover:bg-white/[0.02]"
                >

                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    {/* LEFT */}
                    <div className="flex gap-4">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-400/10 text-lg text-orange-400">
                        🚑
                      </div>

                      <div>

                        <div className="flex flex-wrap items-center gap-2">

                          <h3 className="text-sm font-bold">
                            {mission.id}
                          </h3>

                          <PriorityBadge
                            priority={mission.priority}
                          />

                        </div>

                        <p className="mt-1 text-[9px] text-white/35">
                          {mission.team} · {mission.vehicle}
                        </p>

                        <p className="mt-3 text-xs font-semibold">
                          {mission.destination}
                        </p>

                        <p className="mt-1 text-[9px] text-white/30">
                          Target: {mission.target}
                        </p>

                      </div>

                    </div>

                    {/* RIGHT */}
                    <div className="flex flex-wrap items-center gap-3 lg:justify-end">

                      <div className="rounded-lg border border-white/[0.07] bg-black/20 px-4 py-2.5">

                        <p className="text-[6px] uppercase tracking-wider text-white/20">
                          ETA
                        </p>

                        <p className="mt-1 text-[9px] font-bold">
                          {mission.eta}
                        </p>

                      </div>

                      <StatusBadge status={mission.status} />

                      {mission.status === "Recommended" && (
                        <button
                          onClick={() =>
                            updateMission(mission.id, "Assigned")
                          }
                          className="rounded-lg bg-orange-400 px-4 py-2.5 text-[9px] font-bold text-black transition hover:bg-orange-300"
                        >
                          Assign Mission
                        </button>
                      )}

                      {mission.status === "Assigned" && (
                        <button
                          onClick={() =>
                            updateMission(mission.id, "En route")
                          }
                          className="rounded-lg border border-green-400/20 bg-green-400/10 px-4 py-2.5 text-[9px] font-bold text-green-400 transition hover:bg-green-400/15"
                        >
                          Start Mission
                        </button>
                      )}

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* NOTE */}
          <div className="mt-5 rounded-2xl border border-orange-400/15 bg-orange-400/[0.03] p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-400/10 text-orange-400">
                ✦
              </div>

              <div>

                <p className="text-[8px] font-bold uppercase tracking-[.2em] text-orange-400">
                  Frontend Preview
                </p>

                <p className="mt-1 text-[9px] text-white/35">
                  Mission recommendations shown here are temporary
                  frontend data and will later be replaced by backend
                  intelligence.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}


/* SUMMARY CARD */

function SummaryCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

      <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
        {label}
      </p>

      <p className="mt-3 text-2xl font-black">
        {value.toString().padStart(2, "0")}
      </p>

    </div>
  );
}


/* PRIORITY BADGE */

function PriorityBadge({
  priority,
}: {
  priority: Mission["priority"];
}) {
  const styles =
    priority === "Critical"
      ? "bg-red-400/10 text-red-400 border-red-400/20"
      : priority === "High"
      ? "bg-orange-400/10 text-orange-400 border-orange-400/20"
      : "bg-blue-400/10 text-blue-400 border-blue-400/20";

  return (
    <span
      className={`rounded-full border px-2.5 py-1 text-[7px] font-bold uppercase tracking-wider ${styles}`}
    >
      {priority}
    </span>
  );
}


/* STATUS BADGE */

function StatusBadge({
  status,
}: {
  status: Mission["status"];
}) {
  const styles =
    status === "En route"
      ? "text-green-400 bg-green-400/10 border-green-400/20"
      : status === "Assigned"
      ? "text-blue-400 bg-blue-400/10 border-blue-400/20"
      : "text-orange-400 bg-orange-400/10 border-orange-400/20";

  return (
    <span
      className={`rounded-full border px-3 py-1.5 text-[7px] font-bold uppercase tracking-wider ${styles}`}
    >
      {status}
    </span>
  );
}

export default MissionPlanner;