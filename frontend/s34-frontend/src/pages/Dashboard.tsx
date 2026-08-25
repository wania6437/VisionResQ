import { useState } from "react";
import type { ChangeEvent } from "react";
import { analyzeImage } from "../services/api";
type ImageSlot = {
  file: File;
  preview: string;
};

type Observation = {
  id: string;
  location: string;
  observation: string;
  severity: "Critical" | "High" | "Medium";
  status: "Live" | "Verified" | "Pending";
  notification: "Sent" | "Pending" | "Not sent";
};

type Conflict = {
  id: string;
  location: string;
  aiFinding: string;
  fieldReport: string;
  status: "Verification Required" | "Resolved";
};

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

function Dashboard() {
  const [beforeImage, setBeforeImage] = useState<ImageSlot | null>(null);
  const [afterImage, setAfterImage] = useState<ImageSlot | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStarted, setAnalysisStarted] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);


  const [observations] = useState<Observation[]>([
    {
      id: "OBS-001",
      location: "NH-16 — Zone 03",
      observation: "Road appears blocked by debris",
      severity: "Critical",
      status: "Live",
      notification: "Sent",
    },
    {
      id: "OBS-002",
      location: "Zone 01 — Hospital Road",
      observation: "Emergency access partially restricted",
      severity: "High",
      status: "Pending",
      notification: "Pending",
    },
  ]);

  const [conflicts, setConflicts] = useState<Conflict[]>([
    {
      id: "CON-001",
      location: "NH-16 — Zone 03",
      aiFinding: "Road blocked",
      fieldReport: "Road open",
      status: "Verification Required",
    },
  ]);

  const missions: Mission[] = [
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
  ];

  const handleImageUpload = (
    event: ChangeEvent<HTMLInputElement>,
    type: "before" | "after"
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const preview = URL.createObjectURL(file);

    const imageData: ImageSlot = {
      file,
      preview,
    };

    if (type === "before") {
      setBeforeImage(imageData);
    } else {
      setAfterImage(imageData);
    }

    setAnalysisStarted(false);
  };

  const removeImage = (type: "before" | "after") => {
    if (type === "before" && beforeImage) {
      URL.revokeObjectURL(beforeImage.preview);
      setBeforeImage(null);
    }

    if (type === "after" && afterImage) {
      URL.revokeObjectURL(afterImage.preview);
      setAfterImage(null);
    }

    setAnalysisStarted(false);
  };

  const startAnalysis = async () => {
  if (!afterImage) return;

  setIsAnalyzing(true);
  setAnalysisStarted(false);

  try {
    const result = await analyzeImage(afterImage.file);

    console.log("REAL AI ANALYSIS RESULT:", result);
    setAnalysisResult(result);
    setAnalysisStarted(true);
  } catch (error) {
    console.error("AI analysis failed:", error);
    alert(
      error instanceof Error
        ? error.message
        : "AI analysis failed"
    );
  } finally {
    setIsAnalyzing(false);
  }
};
  const resolveConflict = (id: string) => {
    setConflicts((current) =>
      current.map((conflict) =>
        conflict.id === id
          ? {
              ...conflict,
              status: "Resolved",
            }
          : conflict
      )
    );
  };

  return (
    <main className="min-h-screen bg-[#080b0e] text-white">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <section className="relative overflow-hidden border-b border-white/[0.07]">

        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-orange-500/[0.06] blur-[130px]" />

        <div className="relative px-6 py-8 lg:px-8">

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

            <div>

              <div className="flex items-center gap-2">

                <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_12px_rgba(34,197,94,.5)]" />

                <span className="text-[9px] font-bold uppercase tracking-[.2em] text-green-400">
                  Command Center Online
                </span>

              </div>

              <h1 className="mt-3 text-3xl font-black tracking-tight lg:text-4xl">
                Disaster Response Command
              </h1>

              <p className="mt-2 max-w-2xl text-sm text-white/40">
                Analyze post-disaster imagery and transform visual damage
                into response intelligence.
              </p>

            </div>

            <button
              onClick={startAnalysis}
              disabled={!beforeImage || !afterImage || isAnalyzing}
              className={`rounded-lg px-5 py-3 text-[10px] font-bold transition ${
                beforeImage && afterImage && !isAnalyzing
                  ? "bg-[#ff7a18] text-black hover:bg-orange-400"
                  : "cursor-not-allowed bg-white/[0.06] text-white/20"
              }`}
            >
              {isAnalyzing ? "Analyzing..." : "Analyze Damage →"}
            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <section className="px-6 py-7 lg:px-8">

        <div className="mx-auto max-w-[1600px]">

          {/* =================================================
              OVERVIEW STATS
          ================================================= */}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              label="Damage observations"
              value="12"
              detail="AI / field findings"
              accent="orange"
            />

            <StatCard
              label="Affected zones"
              value="04"
              detail="Currently monitored"
              accent="red"
            />

            <StatCard
              label="Priority zones"
              value="02"
              detail="Require urgent attention"
              accent="orange"
            />

            <StatCard
              label="Missions"
              value="03"
              detail="Response recommendations"
              accent="blue"
            />

          </div>


          {/* =================================================
              DASHBOARD ANALYTICS
          ================================================= */}

          <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_.6fr]">

            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-white/25">
                    Damage Intelligence
                  </p>
                  <h2 className="mt-1 text-sm font-bold">
                    Damage severity overview
                  </h2>
                </div>

                <span className="rounded-full border border-white/10 px-3 py-1.5 text-[7px] uppercase tracking-wider text-white/25">
                  Current findings
                </span>
              </div>

              <div className="mt-7 space-y-5">
                <DashboardBar label="Critical" value={1} total={2} percentage="50%" accent="red" />
                <DashboardBar label="High" value={1} total={2} percentage="50%" accent="orange" />
                <DashboardBar label="Medium" value={0} total={2} percentage="0%" accent="blue" />
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <MiniStat label="Critical" value="01" />
                <MiniStat label="High" value="01" />
                <MiniStat label="Medium" value="00" />
              </div>

            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

              <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-white/25">
                Response Operations
              </p>
              <h2 className="mt-1 text-sm font-bold">Mission status</h2>

              <div className="mt-6 space-y-4">
                <StatusRow label="En route" value="01" percentage="33%" dot="bg-green-400" />
                <StatusRow label="Assigned" value="01" percentage="33%" dot="bg-blue-400" />
                <StatusRow label="Recommended" value="01" percentage="33%" dot="bg-orange-400" />
              </div>

              <div className="mt-6 rounded-xl border border-orange-400/10 bg-orange-400/[0.03] p-4">
                <p className="text-[7px] uppercase tracking-[.2em] text-orange-400">
                  Response readiness
                </p>
                <p className="mt-2 text-xl font-black">03</p>
                <p className="mt-1 text-[8px] text-white/30">
                  active mission recommendations
                </p>
              </div>

            </section>

          </div>


          {/* =================================================
              ANALYSIS STATUS
          ================================================= */}

          <div className="mb-6 mt-5 rounded-xl border border-white/[0.08] bg-white/[0.025] px-5 py-4">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-3">

                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                    isAnalyzing
                      ? "bg-orange-400/10 text-orange-400"
                      : analysisStarted
                      ? "bg-blue-400/10 text-blue-400"
                      : "bg-white/[0.05] text-white/30"
                  }`}
                >
                  {isAnalyzing ? "◌" : analysisStarted ? "✦" : "○"}
                </div>

                <div>

                  <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                    Analysis Status
                  </p>

                  <p className="mt-1 text-xs font-semibold">
                    {isAnalyzing
                      ? "Processing imagery..."
                      : analysisStarted
                      ? "Analysis request submitted"
                      : "Waiting for imagery"}
                  </p>

                </div>

              </div>

              <p className="text-[9px] text-white/25">
                {isAnalyzing
                  ? "VisionResQ is preparing the analysis pipeline."
                  : analysisStarted
                  ? "Real AI results will appear here once the backend is connected."
                  : "Upload before and after imagery to begin."}
              </p>

            </div>

            {isAnalyzing && (
              <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/[0.06]">

                <div className="h-full w-1/2 animate-pulse rounded-full bg-orange-400" />

              </div>
            )}

          </div>
          {analysisResult && (
  <div className="mt-5 rounded-2xl border border-orange-400/20 bg-orange-400/[0.03] p-5">

    <div className="flex items-center justify-between">
      <div>
        <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-orange-400">
          Gemini AI Results
        </p>

        <h2 className="mt-1 text-sm font-bold">
          Damage Analysis
        </h2>
      </div>

      <span className="rounded-full border border-green-400/20 bg-green-400/[0.04] px-3 py-1.5 text-[7px] font-bold uppercase tracking-wider text-green-400">
        AI Complete
      </span>
    </div>

    {/* SUMMARY */}

    <div className="mt-5 rounded-xl border border-white/[0.07] bg-black/20 p-4">
      <p className="text-[7px] font-bold uppercase tracking-[.2em] text-white/20">
        Summary
      </p>

      <p className="mt-2 text-[10px] leading-5 text-white/60">
         {analysisResult.ai_summary || analysisResult.summary || "No summary available."}
      </p>
    </div>

    {/* MAIN METRICS */}

    <div className="mt-4 grid gap-3 sm:grid-cols-2">

      <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4">
        <p className="text-[7px] uppercase tracking-[.2em] text-white/20">
          Damage Level
        </p>

        <p className="mt-2 text-lg font-black uppercase text-orange-400">
          {analysisResult.ai_damage_level || analysisResult.damage_level || "Unknown"}
        </p>
      </div>

      <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4">
        <p className="text-[7px] uppercase tracking-[.2em] text-white/20">
          Confidence
        </p>

      <p className="mt-2 text-lg font-black text-green-400">
  {typeof analysisResult.confidence === "number"
    ? `${Math.round(analysisResult.confidence * 100)}%`
    : "Unknown"}
</p>  
      </div>

    </div>

    {/* AFFECTED OBJECTS */}

    <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/20 p-4">

      <p className="text-[7px] font-bold uppercase tracking-[.2em] text-white/20">
        Affected Objects
      </p>

      {Array.isArray(analysisResult.affected_objects) &&
      analysisResult.affected_objects.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {analysisResult.affected_objects.map(
            (object: any, index: number) => (
              <span
                key={index}
                className="rounded-full border border-orange-400/20 bg-orange-400/[0.05] px-3 py-1.5 text-[8px] text-orange-400"
              >
                {typeof object === "string"
                  ? object
                  : object?.name ||
                    object?.category ||
                    JSON.stringify(object)}
              </span>
            )
          )}
        </div>
      ) : (
        <p className="mt-2 text-[9px] text-white/30">
          No affected objects reported.
        </p>
      )}

    </div>

    {/* FINDINGS */}

    <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/20 p-4">

      <p className="text-[7px] font-bold uppercase tracking-[.2em] text-white/20">
        Findings
      </p>

      {(
  Array.isArray(analysisResult.ai_findings)
    ? analysisResult.ai_findings
    : Array.isArray(analysisResult.findings)
    ? analysisResult.findings
    : []
).length > 0 ? (
  <div className="mt-3 space-y-3">
    
          {(
  Array.isArray(analysisResult.ai_findings)
    ? analysisResult.ai_findings
    : analysisResult.findings
).map(
            (finding: any, index: number) => (
              <div
                key={index}
                className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[9px] font-semibold text-orange-400">
                    {finding.category || "Finding"}
                  </span>

                  <span className="text-[7px] uppercase text-white/30">
                    {finding.severity || "Unknown"}
                  </span>
                </div>

                <p className="mt-2 text-[9px] leading-5 text-white/45">
                  {finding.description || "No description available."}
                </p>

                {typeof finding.confidence === "number" && (
                  <p className="mt-2 text-[7px] text-white/25">
                    Confidence:{" "}
                    {Math.round(finding.confidence * 100)}%
                  </p>
                )}
              </div>
            )
          )}
        </div>
      ) : (
        <p className="mt-2 text-[9px] text-white/30">
          No findings reported.
        </p>
      )}

    </div>

    {/* ACCESSIBILITY */}

    <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/20 p-4">

      <p className="text-[7px] font-bold uppercase tracking-[.2em] text-white/20">
        Accessibility
      </p>

      <p className="mt-2 text-[9px] text-white/45">
        Road status:{" "}
        <span className="font-semibold text-white/70">
          {analysisResult.accessibility?.road_status ||
            "Unknown"}
        </span>
      </p>

      <p className="mt-2 text-[9px] leading-5 text-white/35">
        {analysisResult.accessibility?.explanation ||
          "No accessibility explanation available."}
      </p>

    </div>

    {/* EVIDENCE */}

    <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/20 p-4">

      <p className="text-[7px] font-bold uppercase tracking-[.2em] text-white/20">
        Evidence
      </p>

      {Array.isArray(analysisResult.evidence) &&
      analysisResult.evidence.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {analysisResult.evidence.map(
            (item: string, index: number) => (
              <li
                key={index}
                className="text-[9px] leading-5 text-white/40"
              >
                • {item}
              </li>
            )
          )}
        </ul>
      ) : (
        <p className="mt-2 text-[9px] text-white/30">
          No evidence reported.
        </p>
      )}

    </div>

    {/* SAFETY NOTES */}

    <div className="mt-4 rounded-xl border border-red-400/10 bg-red-400/[0.02] p-4">

      <p className="text-[7px] font-bold uppercase tracking-[.2em] text-red-400/70">
        Safety Notes
      </p>

      {Array.isArray(analysisResult.safety_notes) &&
      analysisResult.safety_notes.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {analysisResult.safety_notes.map(
            (item: string, index: number) => (
              <li
                key={index}
                className="text-[9px] leading-5 text-white/40"
              >
                • {item}
              </li>
            )
          )}
        </ul>
      ) : (
        <p className="mt-2 text-[9px] text-white/30">
          No safety notes reported.
        </p>
      )}

    </div>

  </div>
)}


          {/* =================================================
              IMAGE INPUTS
          ================================================= */}

          <div className="grid gap-5 lg:grid-cols-2">

            <ImageUploadCard
              title="Before Disaster"
              subtitle="Reference imagery"
              image={beforeImage}
              onUpload={(event) =>
                handleImageUpload(event, "before")
              }
              onRemove={() => removeImage("before")}
            />

            <ImageUploadCard
              title="After Disaster"
              subtitle="Affected-area imagery"
              image={afterImage}
              onUpload={(event) =>
                handleImageUpload(event, "after")
              }
              onRemove={() => removeImage("after")}
            />

          </div>


          {/* =================================================
              ANALYSIS PIPELINE
          ================================================= */}

          <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

              <div>

                <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-white/25">
                  VisionResQ Intelligence Pipeline
                </p>

                <h2 className="mt-1 text-sm font-bold">
                  From imagery to priority intelligence
                </h2>

              </div>

              <span className="rounded-full border border-white/10 px-3 py-1.5 text-[7px] font-semibold uppercase tracking-wider text-white/25">
                Human-in-the-loop
              </span>

            </div>

            <div className="mt-7 grid gap-3 md:grid-cols-2 lg:grid-cols-5">

              <PipelineStep
                number="01"
                title="Imagery"
                description="Input"
                active={!!beforeImage && !!afterImage}
              />

              <PipelineStep
                number="02"
                title="AI Vision"
                description={isAnalyzing ? "Processing" : "Waiting"}
                active={isAnalyzing}
              />

              <PipelineStep
                number="03"
                title="Damage Assessment"
                description="Waiting"
                active={false}
              />

              <PipelineStep
                number="04"
                title="Priority Mapping"
                description="Waiting"
                active={false}
              />

              <PipelineStep
                number="05"
                title="Human Verification"
                description="Waiting"
                active={false}
              />

            </div>

          </div>


          {/* =================================================
              RESULTS AREA
          ================================================= */}

          <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_.6fr]">

            {/* MAP */}

            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025]">

              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">

                <div>

                  <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-white/25">
                    Geographic Intelligence
                  </p>

                  <h2 className="mt-1 text-sm font-bold">
                    Priority Map
                  </h2>

                </div>

                <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[7px] text-white/25">
                  Awaiting AI results
                </span>

              </div>


              <div className="relative h-[390px] overflow-hidden bg-[#080d10]">

                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1600&q=85')",
                  }}
                />

                <div className="absolute inset-0 bg-black/50" />

                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                    backgroundSize: "42px 42px",
                  }}
                />


                {/* LIVE MARKERS */}

                <div className="absolute left-[28%] top-[35%]">

                  <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-red-400/20">

                    <div className="h-2.5 w-2.5 rounded-full bg-red-400 shadow-[0_0_20px_6px_rgba(248,113,113,.35)]" />

                  </div>

                </div>


                <div className="absolute left-[62%] top-[58%]">

                  <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-orange-400/20">

                    <div className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_20px_6px_rgba(251,146,60,.35)]" />

                  </div>

                </div>


                <div className="absolute right-[20%] top-[28%]">

                  <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-blue-400/20">

                    <div className="h-7 w-7 rounded-full bg-blue-400/20 flex items-center justify-center">

                      <div className="h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_20px_6px_rgba(96,165,250,.35)]" />

                    </div>

                  </div>

                </div>


                <div className="absolute inset-0 flex items-center justify-center">

                  <div className="max-w-sm px-6 text-center">

                    <div className="relative mx-auto flex h-24 w-24 items-center justify-center">

                      <div className="absolute inset-0 animate-ping rounded-full border border-orange-400/20" />

                      <div className="absolute inset-3 rounded-full border border-orange-400/30" />

                      <div className="h-3 w-3 rounded-full bg-orange-400 shadow-[0_0_30px_10px_rgba(255,122,24,.35)]" />

                    </div>

                    <h3 className="mt-5 text-sm font-bold">
                      Priority map awaiting analysis
                    </h3>

                    <p className="mt-2 text-[9px] leading-5 text-white/30">
                      Once the AI pipeline processes the imagery,
                      affected areas and response priorities will be
                      visualized here.
                    </p>

                  </div>

                </div>


                {/* LEGEND */}

                <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-black/60 p-4 backdrop-blur-xl">

                  <p className="text-[7px] font-semibold uppercase tracking-[.2em] text-white/25">
                    Future map layers
                  </p>

                  <div className="mt-3 space-y-2">

                    <MapLegend
                      color="bg-orange-400"
                      label="Damage severity"
                    />

                    <MapLegend
                      color="bg-red-400"
                      label="Response priority"
                    />

                    <MapLegend
                      color="bg-blue-400"
                      label="Infrastructure"
                    />

                  </div>

                </div>

              </div>

            </div>


            {/* RESPONSE INTELLIGENCE */}

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

              <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-white/25">
                Response Intelligence
              </p>

              <h2 className="mt-1 text-sm font-bold">
                Priority assessment
              </h2>

              <div className="mt-6 rounded-xl border border-dashed border-white/10 bg-black/20 p-7 text-center">

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-orange-400/10 text-lg text-orange-400">
                  ◆
                </div>

                <p className="mt-4 text-xs font-semibold">
                  No priority zones yet
                </p>

                <p className="mt-2 text-[9px] leading-5 text-white/30">
                  Priority is generated from analyzed damage,
                  infrastructure impact and response requirements.
                </p>

              </div>

              <div className="mt-5 space-y-3">

                <InfoRow
                  label="Damage assessment"
                  value="Pending"
                />

                <InfoRow
                  label="Infrastructure impact"
                  value="Pending"
                />

                <InfoRow
                  label="Priority ranking"
                  value="Pending"
                />

                <InfoRow
                  label="Human verification"
                  value="Pending"
                />

              </div>

            </div>

          </div>


          {/* =================================================
              LIVE OBSERVATIONS
          ================================================= */}

          <section className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025]">

            <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center">

              <div>

                <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-white/25">
                  Live Operations
                </p>

                <h2 className="mt-1 text-sm font-bold">
                  Live Observations
                </h2>

              </div>

              <span className="rounded-full border border-green-400/20 bg-green-400/[0.04] px-3 py-1.5 text-[7px] font-bold uppercase tracking-wider text-green-400">
                Live feed
              </span>

            </div>

            <div className="grid gap-3 p-5 lg:grid-cols-2">

              {observations.map((observation) => (
                <ObservationCard
                  key={observation.id}
                  observation={observation}
                />
              ))}

            </div>

          </section>


          {/* =================================================
              CONFLICT DETECTION
          ================================================= */}

          <section className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025]">

            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">

              <div>

                <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-white/25">
                  Human-in-the-loop
                </p>

                <h2 className="mt-1 text-sm font-bold">
                  AI–Field Conflict Detection
                </h2>

              </div>

              <span className="rounded-full border border-red-400/20 bg-red-400/[0.04] px-3 py-1.5 text-[7px] font-bold uppercase tracking-wider text-red-400">
                {
                  conflicts.filter(
                    (item) =>
                      item.status === "Verification Required"
                  ).length
                }{" "}
                requires verification
              </span>

            </div>

            <div className="space-y-3 p-5">

              {conflicts.map((conflict) => (
                <ConflictCard
                  key={conflict.id}
                  conflict={conflict}
                  onResolve={() => resolveConflict(conflict.id)}
                />
              ))}

            </div>

          </section>


          {/* =================================================
              RESCUE MISSION PLANNER
          ================================================= */}

          <section className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025]">

            <div className="flex flex-col justify-between gap-3 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center">

              <div>

                <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-white/25">
                  Response Operations
                </p>

                <h2 className="mt-1 text-sm font-bold">
                  Rescue Mission Planner
                </h2>

              </div>

              <span className="rounded-full border border-orange-400/20 bg-orange-400/[0.04] px-3 py-1.5 text-[7px] font-bold uppercase tracking-wider text-orange-400">
                AI recommendations
              </span>

            </div>

            <div className="grid gap-4 p-5 lg:grid-cols-3">

              {missions.map((mission) => (
                <MissionCard
                  key={mission.id}
                  mission={mission}
                />
              ))}

            </div>

            <div className="border-t border-white/[0.07] px-5 py-4">

              <p className="text-[8px] leading-5 text-white/30">
                Mission recommendations consider severity, affected
                population, vehicle capability, road accessibility,
                distance, estimated travel time and destination capacity.
                Final operational decisions remain with human responders.
              </p>

            </div>

          </section>


          {/* =================================================
              ACTION BAR
          ================================================= */}

          <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:flex-row sm:items-center">

            <div>

              <p className="text-xs font-semibold">
                Ready to analyze?
              </p>

              <p className="mt-1 text-[9px] text-white/30">
                Upload both reference and post-disaster imagery first.
              </p>

            </div>

            <button
              onClick={startAnalysis}
              disabled={!afterImage || isAnalyzing}
              className={`rounded-lg px-6 py-3 text-[10px] font-bold transition ${
                afterImage && !isAnalyzing
                  ? "bg-[#ff7a18] text-black hover:bg-orange-400"
                  : "cursor-not-allowed bg-white/[0.06] text-white/20"
              }`}
            >
              {isAnalyzing
                ? "Processing..."
                : "Run VisionResQ Analysis →"}
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  label,
  value,
  detail,
  accent,
}: {
  label: string;
  value: string;
  detail: string;
  accent: "orange" | "red" | "blue";
}) {
  const accentStyles = {
    orange: "bg-orange-400/10 text-orange-400",
    red: "bg-red-400/10 text-red-400",
    blue: "bg-blue-400/10 text-blue-400",
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
            {label}
          </p>

          <p className="mt-3 text-2xl font-black">
            {value}
          </p>

          <p className="mt-1 text-[8px] text-white/30">
            {detail}
          </p>

        </div>

        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm ${accentStyles[accent]}`}
        >
          ◆
        </div>

      </div>

    </div>
  );
}


/* =========================================================
   IMAGE UPLOAD CARD
========================================================= */

function ImageUploadCard({
  title,
  subtitle,
  image,
  onUpload,
  onRemove,
}: {
  title: string;
  subtitle: string;
  image: ImageSlot | null;
  onUpload: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025]">

      {/* HEADER */}

      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">

        <div>
          <p className="text-[8px] font-semibold uppercase tracking-[.22em] text-orange-400/70">
            {subtitle}
          </p>

          <h2 className="mt-1 text-sm font-bold">
            {title}
          </h2>
        </div>

        {image && (
          <button
            type="button"
            onClick={onRemove}
            className="rounded-lg border border-white/10 px-3 py-1.5 text-[8px] text-white/35 transition hover:border-red-400/30 hover:text-red-400"
          >
            Remove
          </button>
        )}

      </div>


      {/* IMAGE AREA */}

      <div className="p-4">

        {image ? (

          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">

            {/* IMAGE */}

            <div className="relative h-[300px]">

              <img
                src={image.preview}
                alt={title}
                className="h-full w-full object-cover"
              />

              {/* DARK GRADIENT */}

              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/95 to-transparent" />


              {/* IMAGE LABEL */}

              <div className="absolute left-4 top-4">

                <span className="rounded-full border border-white/10 bg-black/65 px-3 py-1.5 text-[7px] font-bold uppercase tracking-[.15em] text-white/70 backdrop-blur-xl">
                  {title}
                </span>

              </div>


              {/* UPLOADED STATUS */}

              <div className="absolute right-4 top-4">

                <span className="rounded-full border border-green-400/20 bg-black/65 px-3 py-1.5 text-[7px] font-bold uppercase tracking-[.15em] text-green-400 backdrop-blur-xl">
                  ✓ Uploaded
                </span>

              </div>


              {/* FILE INFORMATION */}

              <div className="absolute bottom-4 left-4 right-4">

                <p className="truncate text-[10px] font-semibold text-white">
                  {image.file.name}
                </p>

                <p className="mt-1 text-[8px] text-white/40">
                  {(image.file.size / 1024 / 1024).toFixed(2)} MB
                  {" • "}
                  {image.file.type.replace("image/", "").toUpperCase()}
                </p>

              </div>

            </div>

          </div>

        ) : (

          /* EMPTY STATE */

          <label className="flex h-[300px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-black/20 transition hover:border-orange-400/40 hover:bg-orange-400/[0.02]">

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={onUpload}
              className="hidden"
            />

            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-400/10 text-2xl text-orange-400">
              ↑
            </div>

            <p className="mt-5 text-xs font-semibold">
              Upload {title.toLowerCase()} imagery
            </p>

            <p className="mt-2 max-w-xs text-center text-[9px] leading-5 text-white/30">
              PNG, JPG or WEBP
              <br />
              Select an image from your computer.
            </p>

            <span className="mt-5 rounded-lg bg-white/[0.07] px-4 py-2.5 text-[9px] font-semibold text-white/50 transition hover:bg-white/[0.1]">
              Choose Image
            </span>

          </label>

        )}

      </div>

    </div>
  );
}


/* =========================================================
   PIPELINE STEP
========================================================= */

function PipelineStep({
  number,
  title,
  description,
  active,
}: {
  number: string;
  title: string;
  description: string;
  active: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-4 transition ${
        active
          ? "border-orange-400/25 bg-orange-400/[0.04]"
          : "border-white/[0.07] bg-black/10"
      }`}
    >

      <div className="flex items-center justify-between">

        <span
          className={`flex h-8 w-8 items-center justify-center rounded-lg text-[8px] font-bold ${
            active
              ? "bg-orange-400 text-black"
              : "bg-white/[0.05] text-white/25"
          }`}
        >
          {number}
        </span>

        <span
          className={`text-[7px] uppercase tracking-wider ${
            active ? "text-orange-400" : "text-white/20"
          }`}
        >
          {description}
        </span>

      </div>

      <p className="mt-5 text-[10px] font-semibold">
        {title}
      </p>

    </div>
  );
}


/* =========================================================
   LIVE OBSERVATION CARD
========================================================= */

function ObservationCard({
  observation,
}: {
  observation: Observation;
}) {
  const severityStyle = {
    Critical: "border-red-400/20 bg-red-400/[0.04] text-red-400",
    High: "border-orange-400/20 bg-orange-400/[0.04] text-orange-400",
    Medium: "border-yellow-400/20 bg-yellow-400/[0.04] text-yellow-400",
  };

  return (
    <div className="rounded-xl border border-white/[0.07] bg-black/10 p-4">

      <div className="flex items-start justify-between gap-3">

        <div>

          <div className="flex items-center gap-2">

            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

            <span className="text-[7px] font-bold uppercase tracking-wider text-green-400">
              {observation.status}
            </span>

          </div>

          <h3 className="mt-3 text-xs font-bold">
            {observation.location}
          </h3>

        </div>

        <span
          className={`rounded-full border px-2.5 py-1 text-[7px] font-bold uppercase tracking-wider ${severityStyle[observation.severity]}`}
        >
          {observation.severity}
        </span>

      </div>

      <p className="mt-3 text-[9px] leading-5 text-white/40">
        {observation.observation}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">

        <span className="text-[7px] uppercase tracking-wider text-white/20">
          Authority notification
        </span>

        <span
          className={`text-[7px] font-bold uppercase tracking-wider ${
            observation.notification === "Sent"
              ? "text-green-400"
              : "text-orange-400"
          }`}
        >
          {observation.notification}
        </span>

      </div>

    </div>
  );
}


/* =========================================================
   CONFLICT CARD
========================================================= */

function ConflictCard({
  conflict,
  onResolve,
}: {
  conflict: Conflict;
  onResolve: () => void;
}) {
  const resolved = conflict.status === "Resolved";

  return (
    <div
      className={`rounded-xl border p-4 ${
        resolved
          ? "border-green-400/15 bg-green-400/[0.02]"
          : "border-red-400/15 bg-red-400/[0.02]"
      }`}
    >

      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

        <div className="min-w-0">

          <div className="flex items-center gap-2">

            <span
              className={`h-2 w-2 rounded-full ${
                resolved ? "bg-green-400" : "bg-red-400"
              }`}
            />

            <span
              className={`text-[7px] font-bold uppercase tracking-[.2em] ${
                resolved ? "text-green-400" : "text-red-400"
              }`}
            >
              {conflict.status}
            </span>

          </div>

          <h3 className="mt-2 text-xs font-bold">
            {conflict.location}
          </h3>

        </div>

        {!resolved && (
          <button
            onClick={onResolve}
            className="rounded-lg bg-orange-400 px-4 py-2.5 text-[8px] font-bold text-black transition hover:bg-orange-300"
          >
            Mark Verified
          </button>
        )}

      </div>


      <div className="mt-4 grid gap-3 md:grid-cols-2">

        <div className="rounded-lg border border-white/[0.07] bg-black/20 p-4">

          <p className="text-[7px] font-bold uppercase tracking-[.2em] text-white/20">
            AI Finding
          </p>

          <p className="mt-2 text-[10px] font-semibold text-orange-400">
            {conflict.aiFinding}
          </p>

        </div>


        <div className="rounded-lg border border-white/[0.07] bg-black/20 p-4">

          <p className="text-[7px] font-bold uppercase tracking-[.2em] text-white/20">
            Field Report
          </p>

          <p className="mt-2 text-[10px] font-semibold text-blue-400">
            {conflict.fieldReport}
          </p>

        </div>

      </div>

    </div>
  );
}


/* =========================================================
   RESCUE MISSION CARD
========================================================= */

function MissionCard({
  mission,
}: {
  mission: Mission;
}) {
  const priorityStyle = {
    Critical: "text-red-400 bg-red-400/10",
    High: "text-orange-400 bg-orange-400/10",
    Medium: "text-yellow-400 bg-yellow-400/10",
  };

  return (
    <div className="rounded-xl border border-white/[0.07] bg-black/10 p-4 transition hover:border-orange-400/20">

      <div className="flex items-center justify-between">

        <span className="text-[7px] font-bold uppercase tracking-[.2em] text-white/20">
          {mission.id}
        </span>

        <span
          className={`rounded-full px-2.5 py-1 text-[7px] font-bold uppercase tracking-wider ${priorityStyle[mission.priority]}`}
        >
          {mission.priority}
        </span>

      </div>


      <div className="mt-5 flex items-center justify-between">

        <div>

          <p className="text-sm font-bold">
            {mission.team}
          </p>

          <p className="mt-1 text-[8px] text-white/30">
            {mission.vehicle}
          </p>

        </div>

        <div className="text-right">

          <p className="text-[8px] uppercase tracking-wider text-white/20">
            ETA
          </p>

          <p className="mt-1 text-sm font-bold text-orange-400">
            {mission.eta}
          </p>

        </div>

      </div>


      <div className="mt-5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">

        <p className="text-[7px] uppercase tracking-[.2em] text-white/20">
          Mission
        </p>

        <p className="mt-2 text-[9px] font-semibold">
          {mission.destination}
        </p>

        <p className="mt-1 text-[8px] text-white/30">
          Target: {mission.target}
        </p>

      </div>


      <div className="mt-4 flex items-center justify-between">

        <span className="text-[7px] uppercase tracking-wider text-white/20">
          Mission status
        </span>

        <span className="text-[7px] font-bold uppercase tracking-wider text-green-400">
          {mission.status}
        </span>

      </div>

    </div>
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
   INFO ROW
========================================================= */

function InfoRow({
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

      <span className="text-[8px] font-semibold uppercase tracking-wider text-white/20">
        {value}
      </span>

    </div>
  );
}



/* =========================================================
   DASHBOARD BAR
========================================================= */

function DashboardBar({
  label,
  value,
  total,
  percentage,
  accent,
}: {
  label: string;
  value: number;
  total: number;
  percentage: string;
  accent: "red" | "orange" | "blue";
}) {
  const accentStyles = {
    red: { bar: "bg-red-400", text: "text-red-400" },
    orange: { bar: "bg-orange-400", text: "text-orange-400" },
    blue: { bar: "bg-blue-400", text: "text-blue-400" },
  };

  const width = total === 0 ? 0 : Math.min((value / total) * 100, 100);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${accentStyles[accent].bar}`} />
          <span className="text-[9px] font-semibold text-white/45">{label}</span>
        </div>
        <span className={`text-[8px] font-bold ${accentStyles[accent].text}`}>{percentage}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/[0.05]">
        <div className={`h-full rounded-full transition-all duration-700 ${accentStyles[accent].bar}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-black/10 p-3">
      <p className="text-[7px] uppercase tracking-[.18em] text-white/20">{label}</p>
      <p className="mt-2 text-lg font-black">{value}</p>
    </div>
  );
}

function StatusRow({
  label,
  value,
  percentage,
  dot,
}: {
  label: string;
  value: string;
  percentage: string;
  dot: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${dot}`} />
          <span className="text-[9px] text-white/40">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[8px] font-bold text-white/50">{value}</span>
          <span className="text-[7px] text-white/20">{percentage}</span>
        </div>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
        <div className={`h-full rounded-full ${dot}`} style={{ width: percentage }} />
      </div>
    </div>
  );
}


export default Dashboard;