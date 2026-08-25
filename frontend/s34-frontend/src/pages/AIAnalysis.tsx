import { useEffect, useState } from "react";
import { analyzeImage } from "../services/api";
type AnalysisStatus =
  | "waiting"
  | "processing"
  | "completed";

function AIAnalysis({
  selectedImage,
}: {
  selectedImage?: File | null;
}) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
const [preview, setPreview] = useState<string | null>(null);
const [status, setStatus] = useState<AnalysisStatus>("waiting");
const [analysisResult, setAnalysisResult] = useState<any>(null);
  useEffect(() => {
  const file = selectedImage ?? null;

  setSelectedFile(file);

  if (!file) {
    setPreview(null);
    return;
  }

  const objectUrl = URL.createObjectURL(file);
  setPreview(objectUrl);
  setStatus("waiting");

  return () => {
    URL.revokeObjectURL(objectUrl);
  };
}, [selectedImage]);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setSelectedFile(file);
    setStatus("waiting");
  };

  const removeImage = () => {
    setSelectedFile(null);
    setPreview(null);
    setStatus("waiting");
  };

const startAnalysis = async () => {
  if (!selectedFile) return;

  setStatus("processing");

  try {
    const result = await analyzeImage(selectedFile);

    console.log("AI analysis result:", result);
    setAnalysisResult(result);
    setStatus("completed");
  } catch (error) {
    console.error("AI analysis failed:", error);
    setStatus("waiting");
    alert(
      error instanceof Error
        ? error.message
        : "AI analysis failed"
    );
  }
};
  const getStatusText = () => {
    if (status === "processing") {
      return "AI pipeline processing";
    }

    if (status === "completed") {
      return "Analysis request completed";
    }

    return "Waiting for image";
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
              Vision Intelligence
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight">
              AI Analysis
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-white/40">
              Analyze post-disaster imagery to identify visual damage,
              affected regions and infrastructure impact.
            </p>

          </div>


          <div className="flex items-center gap-2">

            <span
              className={`h-2 w-2 rounded-full ${
                status === "processing"
                  ? "animate-pulse bg-orange-400"
                  : status === "completed"
                  ? "bg-green-400"
                  : "bg-white/20"
              }`}
            />

            <span className="text-[8px] uppercase tracking-[.2em] text-white/30">
              {getStatusText()}
            </span>

          </div>

        </div>

      </section>


      {/* =====================================================
          MAIN
      ===================================================== */}

      <section className="p-6 lg:p-8">

        <div className="grid gap-5 xl:grid-cols-[1fr_380px]">


          {/* =================================================
              IMAGE ANALYSIS
          ================================================= */}

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">

            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">

              <div>

                <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                  Vision Engine
                </p>

                <h2 className="mt-1 text-sm font-bold">
                  Image Analysis Workspace
                </h2>

              </div>

              {selectedFile && (
                <button
                  onClick={removeImage}
                  className="rounded-lg border border-white/10 px-3 py-1.5 text-[8px] text-white/35 transition hover:border-red-400/30 hover:text-red-400"
                >
                  Remove
                </button>
              )}

            </div>


            <div className="p-5">

              {preview ? (

                <div className="overflow-hidden rounded-xl border border-white/10 bg-black/20">

                  {/* IMAGE PREVIEW */}

                  <div className="relative h-[470px] overflow-hidden">

                    <img
                      src={preview}
                      alt="Selected disaster imagery"
                      className="h-full w-full object-contain"
                    />

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-5">

                      <p className="truncate text-xs font-semibold">
                        {selectedFile?.name}
                      </p>

                      <p className="mt-1 text-[8px] text-white/35">
                        {selectedFile
                          ? `${(
                              selectedFile.size /
                              1024 /
                              1024
                            ).toFixed(2)} MB`
                          : ""}
                      </p>

                    </div>

                  </div>


                  {/* IMAGE STATUS */}

                  <div className="flex flex-col justify-between gap-4 border-t border-white/[0.07] p-4 sm:flex-row sm:items-center">

                    <div>

                      <p className="text-[7px] uppercase tracking-[.2em] text-white/20">
                        Selected imagery
                      </p>

                      <p className="mt-1 text-[9px] text-white/40">
                        Ready for VisionResQ processing
                      </p>

                    </div>


                    <button
                      onClick={startAnalysis}
                      disabled={status === "processing"}
                      className={`rounded-lg px-5 py-3 text-[9px] font-bold transition ${
                        status === "processing"
                          ? "cursor-not-allowed bg-white/[0.06] text-white/20"
                          : "bg-orange-400 text-black hover:bg-orange-300"
                      }`}
                    >
                      {status === "processing"
                        ? "Analyzing..."
                        : "Start AI Analysis →"}
                    </button>

                  </div>

                </div>

              ) : (

                <label className="flex h-[470px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-black/20 transition hover:border-orange-400/40 hover:bg-orange-400/[0.02]">

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleFileChange}
                  />

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-400/10 text-2xl text-orange-400">
                    ✦
                  </div>

                  <h3 className="mt-5 text-sm font-bold">
                    Upload disaster imagery
                  </h3>

                  <p className="mt-2 max-w-sm text-center text-[9px] leading-5 text-white/30">
                    Upload an image for the VisionResQ analysis
                    pipeline.
                  </p>

                  <p className="mt-1 text-[8px] text-white/20">
                    PNG, JPG or WEBP
                  </p>

                  <span className="mt-6 rounded-lg bg-white/[0.07] px-5 py-3 text-[9px] font-semibold text-white/50 transition hover:bg-white/[0.1]">
                    Select Image
                  </span>

                </label>

              )}

            </div>

          </div>


          {/* =================================================
              RIGHT PANEL
          ================================================= */}

          <div className="space-y-5">


            {/* ANALYSIS STEPS */}

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Analysis Pipeline
              </p>

              <h2 className="mt-1 text-sm font-bold">
                AI processing stages
              </h2>

              <div className="mt-6 space-y-3">

                <AnalysisStep
                  number="01"
                  title="Image preprocessing"
                  status={getStepStatus(1, status)}
                />

                <AnalysisStep
                  number="02"
                  title="Visual feature extraction"
                  status={getStepStatus(2, status)}
                />

                <AnalysisStep
                  number="03"
                  title="Damage assessment"
                  status={getStepStatus(3, status)}
                />

                <AnalysisStep
                  number="04"
                  title="Infrastructure detection"
                  status={getStepStatus(4, status)}
                />

                <AnalysisStep
                  number="05"
                  title="Priority generation"
                  status={getStepStatus(5, status)}
                />

              </div>

            </div>


            {/* ANALYSIS OUTPUT */}

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                    Analysis Output
                  </p>

                  <h2 className="mt-1 text-sm font-bold">
                    {status === "completed"
                      ? "AI analysis results"
                      : "Waiting for analysis"}
                  </h2>

                </div>

                <span
                  className={`rounded-full border px-2.5 py-1 text-[7px] font-bold uppercase tracking-wider ${
                    status === "processing"
                      ? "border-orange-400/20 bg-orange-400/[0.04] text-orange-400"
                      : status === "completed"
                      ? "border-blue-400/20 bg-blue-400/[0.04] text-blue-400"
                      : "border-white/10 text-white/20"
                  }`}
                >
                  {status === "processing"
                    ? "Processing"
                    : status === "completed"
                    ? "Ready"
                    : "Pending"}
                </span>

              </div>


             <div className="mt-5 space-y-3">

  <OutputRow
    label="Detected damage"
    value={
      analysisResult?.damage_level ??
      analysisResult?.ai_damage_level ??
      "Pending"
    }
  />

  <OutputRow
    label="Affected zones"
    value={
      Array.isArray(analysisResult?.affected_objects)
        ? analysisResult.affected_objects.join(", ")
        : "Pending"
    }
  />

  <OutputRow
  label="Infrastructure"
  value={
    Array.isArray(analysisResult?.findings)
      ? analysisResult.findings
          .map((item: any) => item.category)
          .filter(Boolean)
          .join(", ") || "None detected"
      : Array.isArray(analysisResult?.ai_findings)
        ? analysisResult.ai_findings
            .map((item: any) => item.category)
            .filter(Boolean)
            .join(", ") || "None detected"
        : "Pending"
  }
/>

  <OutputRow
    label="Confidence"
    value={
      analysisResult?.confidence !== undefined
        ? `${Math.round(analysisResult.confidence * 100)}%`
        : analysisResult?.ai_confidence !== undefined
        ? `${Math.round(analysisResult.ai_confidence * 100)}%`
        : "Pending"
    }
  />

</div> 


              
            </div>


            {/* IMPORTANT */}

            <div className="rounded-2xl border border-orange-400/15 bg-orange-400/[0.03] p-5">

              <p className="text-[8px] font-bold uppercase tracking-[.2em] text-orange-400">
                Analysis Integrity
              </p>

              <p className="mt-3 text-[9px] leading-5 text-white/35">
                Analysis results shown here will come from the actual
                VisionResQ AI pipeline. No fabricated damage scores
                or confidence values are displayed.
              </p>

            </div>

          </div>

        </div>


        {/* =====================================================
            ANALYSIS FLOW
        ===================================================== */}

        <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

          <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
            Intelligence Flow
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-5">

            <FlowCard
              number="01"
              title="Image"
              description="Upload disaster imagery"
            />

            <FlowCard
              number="02"
              title="AI Detection"
              description="Identify visual damage"
            />

            <FlowCard
              number="03"
              title="Mapping"
              description="Place findings geographically"
            />

            <FlowCard
              number="04"
              title="Verification"
              description="Human review of findings"
            />

            <FlowCard
              number="05"
              title="Priority"
              description="Generate response intelligence"
            />

          </div>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   ANALYSIS STEP
========================================================= */

function AnalysisStep({
  number,
  title,
  status,
}: {
  number: string;
  title: string;
  status: "Waiting" | "Processing" | "Ready";
}) {
  const isProcessing = status === "Processing";
  const isReady = status === "Ready";

  return (
    <div
      className={`flex items-center gap-3 rounded-lg border p-3 transition ${
        isProcessing
          ? "border-orange-400/25 bg-orange-400/[0.04]"
          : isReady
          ? "border-green-400/15 bg-green-400/[0.02]"
          : "border-white/[0.06] bg-black/10"
      }`}
    >

      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg text-[8px] font-bold ${
          isProcessing
            ? "bg-orange-400 text-black"
            : isReady
            ? "bg-green-400/10 text-green-400"
            : "bg-white/[0.05] text-white/30"
        }`}
      >
        {isReady ? "✓" : number}
      </span>

      <span className="flex-1 text-[9px] text-white/45">
        {title}
      </span>

      <span
        className={`text-[7px] uppercase tracking-wider ${
          isProcessing
            ? "animate-pulse text-orange-400"
            : isReady
            ? "text-green-400"
            : "text-white/20"
        }`}
      >
        {status}
      </span>

    </div>
  );
}


/* =========================================================
   OUTPUT ROW
========================================================= */

function OutputRow({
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

      <span className="text-[8px] font-semibold text-white/20">
        {value}
      </span>

    </div>
  );
}


/* =========================================================
   FLOW CARD
========================================================= */

function FlowCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-black/10 p-4">

      <span className="text-[8px] font-bold text-orange-400">
        {number}
      </span>

      <p className="mt-4 text-[9px] font-semibold">
        {title}
      </p>

      <p className="mt-1 text-[8px] leading-4 text-white/25">
        {description}
      </p>

    </div>
  );
}


/* =========================================================
   PIPELINE STATUS
========================================================= */

function getStepStatus(
  step: number,
  status: AnalysisStatus
): "Waiting" | "Processing" | "Ready" {
  if (status === "waiting") {
    return "Waiting";
  }

  if (status === "processing") {
    if (step === 1 || step === 2) {
      return "Processing";
    }

    return "Waiting";
  }

  if (status === "completed") {
    return "Ready";
  }

  return "Waiting";
}


export default AIAnalysis;