import { useState } from "react";

type MarkerType = "Damage" | "Priority" | "Infrastructure";

type MapMarker = {
  id: string;
  name: string;
  type: MarkerType;
  category: string;
  status: string;
  severity: string;
  description: string;
  position: {
    left: string;
    top: string;
  };
};

function DisasterMap() {
  const [layer, setLayer] = useState<MarkerType>("Damage");
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(
    null
  );
  const [search, setSearch] = useState("");
  const [zoom, setZoom] = useState(1);

  // NEW FILTER
  const [filter, setFilter] = useState("All");

  const layers: MarkerType[] = [
    "Damage",
    "Priority",
    "Infrastructure",
  ];

  /*
   * TEMPORARY FRONTEND MAP DATA
   *
   * This will later be replaced with backend/API data.
   */

  const markers: MapMarker[] = [
    {
      id: "D-001",
      name: "NH-16 — Zone 03",
      type: "Damage",
      category: "Road",
      status: "Blocked",
      severity: "Critical",
      description:
        "AI observation indicates possible road blockage caused by debris.",
      position: {
        left: "28%",
        top: "35%",
      },
    },

    {
      id: "D-002",
      name: "Zone 01 — Residential Area",
      type: "Damage",
      category: "Buildings",
      status: "Damaged",
      severity: "High",
      description:
        "Visual assessment indicates potential structural damage.",
      position: {
        left: "62%",
        top: "58%",
      },
    },

    {
      id: "P-001",
      name: "Zone 03 — Emergency Area",
      type: "Priority",
      category: "Priority Zone",
      status: "Urgent",
      severity: "Critical",
      description:
        "High-priority area requiring human verification and response planning.",
      position: {
        left: "42%",
        top: "45%",
      },
    },

    {
      id: "P-002",
      name: "Zone 04 — Affected Area",
      type: "Priority",
      category: "Priority Zone",
      status: "High Priority",
      severity: "High",
      description:
        "Area identified for further response assessment.",
      position: {
        left: "72%",
        top: "30%",
      },
    },

    {
      id: "I-001",
      name: "Hospital 2",
      type: "Infrastructure",
      category: "Hospital",
      status: "Operational",
      severity: "Critical Infrastructure",
      description:
        "Healthcare facility available for emergency response coordination.",
      position: {
        left: "20%",
        top: "65%",
      },
    },

    {
      id: "I-002",
      name: "Relief Shelter",
      type: "Infrastructure",
      category: "Shelter",
      status: "Available",
      severity: "Essential Service",
      description:
        "Potential relief location for affected populations.",
      position: {
        left: "76%",
        top: "68%",
      },
    },

    {
      id: "I-003",
      name: "Bridge 01",
      type: "Infrastructure",
      category: "Bridge",
      status: "Requires Inspection",
      severity: "High",
      description:
        "Bridge requires inspection before being used for rescue routing.",
      position: {
        left: "55%",
        top: "22%",
      },
    },
  ];

  /*
   * FILTER OPTIONS
   */

  const filterOptions =
    layer === "Damage"
      ? ["All", "Critical", "High", "Medium"]
      : layer === "Priority"
      ? ["All", "Critical", "High", "Medium"]
      : ["All", "Operational", "Requires Inspection", "Unavailable"];

  /*
   * FILTER MARKERS
   */

  const visibleMarkers = markers.filter((marker) => {
    const matchesLayer = marker.type === layer;

    const matchesSearch =
      search.trim() === "" ||
      marker.name.toLowerCase().includes(search.toLowerCase()) ||
      marker.category.toLowerCase().includes(search.toLowerCase()) ||
      marker.status.toLowerCase().includes(search.toLowerCase()) ||
      marker.severity.toLowerCase().includes(search.toLowerCase());

    let matchesFilter = true;

    if (filter !== "All") {
      if (
        layer === "Damage" ||
        layer === "Priority"
      ) {
        matchesFilter = marker.severity === filter;
      } else {
        matchesFilter = marker.status === filter;
      }
    }

    return matchesLayer && matchesSearch && matchesFilter;
  });

  /*
   * CHANGE ZOOM
   */

  const changeZoom = (amount: number) => {
    setZoom((current) => {
      const next = current + amount;

      if (next < 0.8) return 0.8;
      if (next > 1.5) return 1.5;

      return next;
    });
  };

  /*
   * RESET
   */

  const resetMap = () => {
    setZoom(1);
    setSearch("");
    setFilter("All");
    setSelectedMarker(null);
  };

  /*
   * CHANGE LAYER
   */

  const changeLayer = (item: MarkerType) => {
    setLayer(item);
    setFilter("All");
    setSelectedMarker(null);
  };

  return (
    <main className="min-h-screen bg-[#080b0e] text-white">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <section className="border-b border-white/[0.07] px-6 py-7 lg:px-8">

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>

            <p className="text-[8px] font-bold uppercase tracking-[.25em] text-orange-400">
              Geographic Intelligence
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight">
              Disaster Map
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-white/40">
              Visualize affected areas, damage observations and response
              intelligence across the disaster region.
            </p>

          </div>


          {/* LAYER FILTERS */}

          <div className="flex flex-wrap items-center gap-2">

            {layers.map((item) => (

              <button
                key={item}
                onClick={() => changeLayer(item)}
                className={`rounded-lg px-4 py-2.5 text-[9px] font-semibold transition ${
                  layer === item
                    ? "bg-orange-400 text-black shadow-[0_8px_25px_rgba(255,122,24,.15)]"
                    : "border border-white/10 bg-white/[0.03] text-white/40 hover:text-white"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          MAP CONTENT
      ===================================================== */}

      <section className="p-6 lg:p-8">

        <div className="grid gap-5 xl:grid-cols-[1fr_320px]">


          {/* =================================================
              MAP
          ================================================= */}

          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025]">

            <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center">

              <div>

                <p className="text-[7px] uppercase tracking-[.2em] text-white/25">
                  Live Geographic View
                </p>

                <h2 className="mt-1 text-sm font-bold">
                  Affected Region
                </h2>

              </div>

              <div className="flex items-center gap-2">

                <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />

                <span className="text-[8px] text-white/35">
                  {layer} layer
                </span>

              </div>

            </div>


            {/* SEARCH + FILTER */}

            <div className="border-b border-white/[0.07] px-5 py-3">

              <div className="flex flex-col gap-2 sm:flex-row">

                {/* SEARCH */}

                <div className="relative flex-1">

                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[12px] text-white/25">
                    ⌕
                  </span>

                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search location, infrastructure or status..."
                    className="w-full rounded-lg border border-white/[0.08] bg-black/20 py-2.5 pl-9 pr-4 text-[9px] text-white outline-none placeholder:text-white/20 focus:border-orange-400/30"
                  />

                </div>


                {/* SEVERITY / STATUS FILTER */}

                <select
                  value={filter}
                  onChange={(event) => {
                    setFilter(event.target.value);
                    setSelectedMarker(null);
                  }}
                  className="rounded-lg border border-white/[0.08] bg-[#0b0f13] px-3 py-2.5 text-[9px] text-white/45 outline-none focus:border-orange-400/30"
                >

                  {filterOptions.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-[#0b0f13] text-white"
                    >
                      {option === "All"
                        ? "All"
                        : layer === "Infrastructure"
                        ? option
                        : `${option} severity`}
                    </option>
                  ))}

                </select>

              </div>

            </div>


            {/* ACTIVE FILTER INFO */}

            {filter !== "All" && (
              <div className="border-b border-orange-400/10 bg-orange-400/[0.02] px-5 py-2.5">

                <div className="flex items-center justify-between">

                  <p className="text-[8px] text-white/30">

                    Showing{" "}

                    <span className="font-semibold text-orange-400">
                      {filter}
                    </span>{" "}

                    {layer === "Infrastructure"
                      ? "infrastructure"
                      : "severity"}{" "}

                    locations

                  </p>

                  <button
                    onClick={() => setFilter("All")}
                    className="text-[7px] uppercase tracking-wider text-white/25 transition hover:text-orange-400"
                  >
                    Clear
                  </button>

                </div>

              </div>
            )}


            {/* MAP AREA */}

            <div className="relative h-[620px] overflow-hidden">

              <div
                className="absolute inset-0 bg-cover bg-center opacity-45 transition-transform duration-300"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1800&q=90')",
                  transform: `scale(${zoom})`,
                }}
              />

              <div className="absolute inset-0 bg-black/50" />


              {/* GRID */}

              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
                  backgroundSize: "45px 45px",
                }}
              />


              {/* PRIORITY ZONE HIGHLIGHTS */}

              {layer === "Priority" && (
                <>
                  <div
                    className="absolute h-32 w-32 rounded-full border border-red-400/30 bg-red-400/[0.07] blur-[1px]"
                    style={{
                      left: "36%",
                      top: "37%",
                    }}
                  />

                  <div
                    className="absolute h-28 w-28 rounded-full border border-orange-400/30 bg-orange-400/[0.06] blur-[1px]"
                    style={{
                      left: "66%",
                      top: "22%",
                    }}
                  />
                </>
              )}


              {/* MAP MARKERS */}

              {visibleMarkers.map((marker) => (

                <button
                  key={marker.id}
                  onClick={() => setSelectedMarker(marker)}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: marker.position.left,
                    top: marker.position.top,
                  }}
                  title={marker.name}
                >

                  {/* PRIORITY PULSE */}

                  {marker.type === "Priority" && (
                    <span className="absolute -inset-3 animate-ping rounded-full bg-red-400/10" />
                  )}


                  {/* MARKER */}

                  <span
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border shadow-lg transition group-hover:scale-110 ${
                      marker.type === "Damage"
                        ? "border-orange-400/40 bg-orange-400/15 text-orange-400"
                        : marker.type === "Priority"
                        ? "border-red-400/50 bg-red-400/20 text-red-400"
                        : "border-blue-400/40 bg-blue-400/15 text-blue-400"
                    }`}
                  >

                    <span className="h-2.5 w-2.5 rounded-full bg-current shadow-[0_0_18px_currentColor]" />

                  </span>


                  {/* LABEL */}

                  <span className="pointer-events-none absolute left-1/2 top-11 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-black/80 px-2.5 py-1.5 text-[7px] font-semibold text-white/70 opacity-0 backdrop-blur-xl transition group-hover:opacity-100">
                    {marker.name}
                  </span>

                </button>

              ))}


              {/* NO RESULT */}

              {visibleMarkers.length === 0 && (
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">

                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.05] text-xl text-white/25">
                    ⌕
                  </div>

                  <h3 className="mt-4 text-sm font-bold">
                    No locations found
                  </h3>

                  <p className="mt-2 text-[9px] text-white/30">
                    Try another search, layer or filter.
                  </p>

                </div>
              )}


              {/* MAP STATUS */}

              {visibleMarkers.length > 0 && !selectedMarker && (
                <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">

                  <div className="relative mx-auto flex h-28 w-28 items-center justify-center">

                    <div className="absolute inset-0 rounded-full border border-orange-400/10" />

                    <div className="absolute inset-4 rounded-full border border-orange-400/15" />

                    <div className="h-2 w-2 rounded-full bg-orange-400 shadow-[0_0_25px_8px_rgba(255,122,24,.25)]" />

                  </div>

                  <p className="mt-4 text-[8px] text-white/20">
                    Select a marker to inspect intelligence
                  </p>

                </div>
              )}


              {/* SELECTED MARKER */}

              {selectedMarker && (

                <div className="absolute bottom-5 right-5 w-[280px] rounded-xl border border-white/10 bg-black/80 p-4 shadow-2xl backdrop-blur-xl">

                  <div className="flex items-start justify-between gap-3">

                    <div>

                      <p
                        className={`text-[7px] font-bold uppercase tracking-[.2em] ${
                          selectedMarker.type === "Damage"
                            ? "text-orange-400"
                            : selectedMarker.type === "Priority"
                            ? "text-red-400"
                            : "text-blue-400"
                        }`}
                      >
                        {selectedMarker.type}
                      </p>

                      <h3 className="mt-1 text-xs font-bold">
                        {selectedMarker.name}
                      </h3>

                    </div>

                    <button
                      onClick={() => setSelectedMarker(null)}
                      className="text-white/25 transition hover:text-white"
                    >
                      ×
                    </button>

                  </div>


                  <div className="mt-4 grid grid-cols-2 gap-2">

                    <SmallInfo
                      label="Category"
                      value={selectedMarker.category}
                    />

                    <SmallInfo
                      label="Status"
                      value={selectedMarker.status}
                    />

                  </div>


                  <div className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.03] p-3">

                    <p className="text-[7px] uppercase tracking-[.18em] text-white/20">
                      Severity
                    </p>

                    <p className="mt-1 text-[9px] font-semibold">
                      {selectedMarker.severity}
                    </p>

                  </div>


                  <p className="mt-3 text-[8px] leading-5 text-white/35">
                    {selectedMarker.description}
                  </p>


                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">

                    <span className="text-[7px] uppercase tracking-wider text-white/20">
                      Marker ID
                    </span>

                    <span className="text-[7px] font-semibold text-white/40">
                      {selectedMarker.id}
                    </span>

                  </div>

                </div>

              )}


              {/* MAP CONTROLS */}

              <div className="absolute right-5 top-5 flex flex-col gap-2">

                <button
                  onClick={() => changeZoom(0.1)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/60 text-white/50 backdrop-blur-xl transition hover:text-white"
                >
                  +
                </button>

                <button
                  onClick={() => changeZoom(-0.1)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/60 text-white/50 backdrop-blur-xl transition hover:text-white"
                >
                  −
                </button>

                <button
                  onClick={resetMap}
                  className="mt-2 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/60 text-white/50 backdrop-blur-xl transition hover:text-white"
                  title="Reset map"
                >
                  ◉
                </button>

              </div>


              {/* LEGEND */}

              <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-black/65 p-4 backdrop-blur-xl">

                <p className="text-[7px] font-semibold uppercase tracking-[.2em] text-white/25">
                  Map layers
                </p>

                <div className="mt-3 space-y-2">

                  <MapLegend
                    color="bg-orange-400"
                    label="Damage"
                  />

                  <MapLegend
                    color="bg-red-400"
                    label="Priority"
                  />

                  <MapLegend
                    color="bg-blue-400"
                    label="Infrastructure"
                  />

                </div>

              </div>

            </div>

          </div>


          {/* =================================================
              SIDE PANEL
          ================================================= */}

          <div className="space-y-5">


            {/* CURRENT REGION */}

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Current Region
              </p>

              {selectedMarker ? (

                <>
                  <h2 className="mt-2 text-sm font-bold">
                    {selectedMarker.name}
                  </h2>

                  <p className="mt-2 text-[9px] leading-5 text-white/30">
                    {selectedMarker.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-[7px] uppercase tracking-wider text-white/20">
                      Status
                    </span>

                    <span className="text-[8px] font-semibold text-orange-400">
                      {selectedMarker.status}
                    </span>

                  </div>
                </>

              ) : (

                <>
                  <h2 className="mt-2 text-sm font-bold">
                    No region selected
                  </h2>

                  <p className="mt-2 text-[9px] leading-5 text-white/30">
                    Select an analyzed location on the map to inspect
                    its damage and response information.
                  </p>
                </>

              )}

            </div>


            {/* MAP INTELLIGENCE */}

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Map Intelligence
              </p>

              <div className="mt-5 space-y-4">

                <MapInfo
                  label="Affected zones"
                  value="04"
                />

                <MapInfo
                  label="Priority zones"
                  value="02"
                />

                <MapInfo
                  label="Infrastructure"
                  value="03"
                />

                <MapInfo
                  label="Verified findings"
                  value="Pending"
                />

              </div>

            </div>


            {/* MARKER SUMMARY */}

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Visible Markers
              </p>

              <div className="mt-4 space-y-3">

                <MarkerSummary
                  label="Damage observations"
                  value={
                    markers.filter(
                      (marker) => marker.type === "Damage"
                    ).length
                  }
                />

                <MarkerSummary
                  label="Priority locations"
                  value={
                    markers.filter(
                      (marker) => marker.type === "Priority"
                    ).length
                  }
                />

                <MarkerSummary
                  label="Infrastructure"
                  value={
                    markers.filter(
                      (marker) => marker.type === "Infrastructure"
                    ).length
                  }
                />

                <MarkerSummary
                  label="Currently visible"
                  value={visibleMarkers.length}
                />

              </div>

            </div>


            {/* INTELLIGENCE NOTE */}

            <div className="rounded-2xl border border-orange-400/15 bg-orange-400/[0.03] p-5">

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-400/10 text-orange-400">
                ✦
              </div>

              <h3 className="mt-4 text-xs font-bold">
                Geographic intelligence
              </h3>

              <p className="mt-2 text-[9px] leading-5 text-white/30">
                Select markers to inspect damage observations,
                priority information and critical infrastructure.
                Backend-generated data will replace these temporary
                frontend markers later.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   MAP LEGEND
========================================================= */

function MapLegend({
  color,
  label,
}: {
  color: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">

      <span className={`h-2 w-2 rounded-full ${color}`} />

      <span className="text-[8px] text-white/45">
        {label}
      </span>

    </div>
  );
}


/* =========================================================
   MAP INFO
========================================================= */

function MapInfo({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">

      <span className="text-[9px] text-white/35">
        {label}
      </span>

      <span className="text-[8px] font-semibold text-white/25">
        {value}
      </span>

    </div>
  );
}


/* =========================================================
   SMALL INFO
========================================================= */

function SmallInfo({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-3">

      <p className="text-[6px] uppercase tracking-[.18em] text-white/20">
        {label}
      </p>

      <p className="mt-1 truncate text-[8px] font-semibold text-white/50">
        {value}
      </p>

    </div>
  );
}


/* =========================================================
   MARKER SUMMARY
========================================================= */

function MarkerSummary({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center justify-between">

      <span className="text-[9px] text-white/35">
        {label}
      </span>

      <span className="rounded-md bg-white/[0.05] px-2 py-1 text-[8px] font-bold text-white/45">
        {value}
      </span>

    </div>
  );
}


export default DisasterMap;