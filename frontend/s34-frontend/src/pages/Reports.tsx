import { useState } from "react";

type ReportType =
  | "Priority Response Report"
  | "Infrastructure Impact Report"
  | "Damage Assessment Report";

const reportTypes: {
  title: ReportType;
  description: string;
  icon: string;
}[] = [
  {
    title: "Priority Response Report",
    description:
      "Summarize affected areas and response priorities.",
    icon: "◆",
  },
  {
    title: "Infrastructure Impact Report",
    description:
      "Summarize infrastructure observations and potential impact.",
    icon: "▦",
  },
  {
    title: "Damage Assessment Report",
    description:
      "Summarize AI-generated damage assessment findings.",
    icon: "◈",
  },
];

function Reports() {
  const [selectedReport, setSelectedReport] =
    useState<ReportType | null>(null);

  const [generatingReport, setGeneratingReport] =
  useState<ReportType | null>(null);

  const [reportGenerated, setReportGenerated] = useState(false);

  const generateReport = (type: ReportType) => {
  setSelectedReport(type);
  setGeneratingReport(type);
  setReportGenerated(false);

  setTimeout(() => {
    setGeneratingReport(null);
    setReportGenerated(true);
  }, 1200);
};

  const printReport = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-[#080b0e] text-white">

      {/* HEADER */}

      <section className="border-b border-white/[0.07] px-6 py-7 lg:px-8">

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>

            <p className="text-[8px] font-bold uppercase tracking-[.25em] text-orange-400">
              Decision Support
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight">
              Reports
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-white/40">
              Convert verified disaster intelligence into structured
              response reports.
            </p>

          </div>

          {reportGenerated && (
            <div className="flex items-center gap-2">

              <span className="h-2 w-2 rounded-full bg-green-400" />

              <span className="text-[8px] font-bold uppercase tracking-[.2em] text-green-400">
                Report Ready
              </span>

            </div>
          )}

        </div>

      </section>


      {/* MAIN */}

      <section className="p-6 lg:p-8">

        {/* REPORT TYPES */}

        <div className="grid gap-5 lg:grid-cols-3">

          {reportTypes.map((report) => {

            const selected = selectedReport === report.title;

            return (
              <div
                key={report.title}
                className={`rounded-2xl border bg-white/[0.025] p-6 transition ${
                  selected
                    ? "border-orange-400/30 bg-orange-400/[0.03]"
                    : "border-white/[0.08] hover:border-orange-400/20"
                }`}
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-400/10 text-lg text-orange-400">
                    {report.icon}
                  </div>

                  {selected && (
                    <span className="rounded-full border border-orange-400/20 px-2.5 py-1 text-[7px] font-bold uppercase tracking-wider text-orange-400">
                      Selected
                    </span>
                  )}

                </div>

                <h2 className="mt-7 text-sm font-bold">
                  {report.title}
                </h2>

                <p className="mt-2 text-[9px] leading-5 text-white/30">
                  {report.description}
                </p>

                <button
                  type="button"
                  onClick={() => generateReport(report.title)}
                  disabled={generatingReport !== null}
                  className={`mt-6 w-full rounded-lg py-3 text-[9px] font-bold transition ${
                    generatingReport
  ? "cursor-not-allowed bg-white/[0.05] text-white/20"
  : "bg-orange-400 text-black hover:bg-orange-300"
                  }`}
                >
                  {generatingReport === report.title
  ? "Generating..."
  : "Generate Report"}
                </button>

              </div>
            );
          })}

        </div>


        {/* REPORT PREVIEW */}

        <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025]">

          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] px-5 py-4 sm:flex-row sm:items-center">

            <div>

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Report Preview
              </p>

              <h2 className="mt-1 text-sm font-bold">
                {selectedReport ?? "Response Intelligence Summary"}
              </h2>

            </div>

            {reportGenerated && (
              <button
                type="button"
                onClick={printReport}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-[8px] font-semibold text-white/50 transition hover:border-orange-400/30 hover:text-orange-400"
              >
                Print / Save Report
              </button>
            )}

          </div>


          {reportGenerated ? (

            <div className="p-6">

              {/* REPORT HEADER */}

              <div className="rounded-xl border border-orange-400/15 bg-orange-400/[0.03] p-5">

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <p className="text-[7px] font-bold uppercase tracking-[.2em] text-orange-400">
                      VisionResQ
                    </p>

                    <h3 className="mt-2 text-lg font-black">
                      {selectedReport}
                    </h3>

                    <p className="mt-2 text-[8px] text-white/30">
                      Frontend report preview • Generated locally
                    </p>

                  </div>

                  <span className="rounded-full border border-green-400/20 bg-green-400/[0.04] px-3 py-1.5 text-[7px] font-bold uppercase tracking-wider text-green-400">
                    Ready
                  </span>

                </div>

              </div>


              {/* SUMMARY */}

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                <ReportMetric
                  label="Affected Zones"
                  value="04"
                />

                <ReportMetric
                  label="Priority Zones"
                  value="02"
                />

                <ReportMetric
                  label="Infrastructure"
                  value="03"
                />

                <ReportMetric
                  label="Verification"
                  value="Complete"
                />

              </div>


              {/* FINDINGS */}

              <div className="mt-5 grid gap-5 lg:grid-cols-2">

                <ReportSection
                  title="Key Findings"
                  items={[
                    "Road blockage identified in Zone 03.",
                    "Emergency access partially restricted.",
                    "Critical infrastructure requires inspection.",
                  ]}
                />

                <ReportSection
                  title="Response Priorities"
                  items={[
                    "Review critical damage observations.",
                    "Verify affected infrastructure.",
                    "Prioritize emergency-access locations.",
                  ]}
                />

              </div>


              {/* STATUS */}

              <div className="mt-5 rounded-xl border border-white/[0.07] bg-black/10 p-5">

                <p className="text-[8px] font-semibold uppercase tracking-[.2em] text-white/25">
                  Report Status
                </p>

                <div className="mt-4 flex flex-wrap gap-3">

                  <StatusPill text="AI Analysis" />

                  <StatusPill text="Priority Mapping" />

                  <StatusPill text="Human Verification" />

                  <StatusPill text="Report Ready" />

                </div>

              </div>


              {/* INTEGRITY NOTE */}

              <div className="mt-5 rounded-xl border border-orange-400/15 bg-orange-400/[0.03] p-4">

                <p className="text-[8px] font-semibold text-orange-400">
                  Frontend Preview
                </p>

                <p className="mt-1 text-[8px] leading-5 text-white/30">
                  This report currently uses frontend demonstration
                  data. Actual AI findings and verified observations
                  will be supplied by the backend when integration
                  is performed.
                </p>

              </div>

            </div>

          ) : (

            <div className="grid min-h-[350px] place-items-center p-8">

              <div className="max-w-md text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-400/10 text-2xl text-orange-400">
                  ▤
                </div>

                <h3 className="mt-5 text-sm font-bold">
                  {generatingReport
  ? "Preparing report..."
  : "No report generated"}
                </h3>

                <p className="mt-2 text-[9px] leading-5 text-white/30">
                  {generatingReport
  ? "Preparing the report interface from the available disaster intelligence."
  : "Choose a report type above to generate a frontend report preview."}
                </p>

              </div>

            </div>

          )}

        </div>


        {/* REPORT FLOW */}

        <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">

          <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
            Report Generation Flow
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-4">

            {[
              ["01", "AI Analysis"],
              ["02", "Prioritization"],
              ["03", "Human Verification"],
              ["04", "Response Report"],
            ].map(([number, title]) => (

              <div
                key={number}
                className="rounded-xl border border-white/[0.07] bg-black/10 p-4"
              >

                <span className="text-[8px] font-bold text-orange-400">
                  {number}
                </span>

                <p className="mt-4 text-[9px] font-semibold">
                  {title}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   REPORT METRIC
========================================================= */

function ReportMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-black/10 p-4">

      <p className="text-[7px] uppercase tracking-[.18em] text-white/25">
        {label}
      </p>

      <p className="mt-2 text-lg font-black">
        {value}
      </p>

    </div>
  );
}


/* =========================================================
   REPORT SECTION
========================================================= */

function ReportSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-black/10 p-5">

      <p className="text-[8px] font-semibold uppercase tracking-[.2em] text-white/25">
        {title}
      </p>

      <div className="mt-4 space-y-3">

        {items.map((item) => (

          <div
            key={item}
            className="flex gap-3 rounded-lg border border-white/[0.05] bg-white/[0.02] p-3"
          >

            <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />

            <p className="text-[8px] leading-4 text-white/45">
              {item}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}


/* =========================================================
   STATUS PILL
========================================================= */

function StatusPill({
  text,
}: {
  text: string;
}) {
  return (
    <span className="rounded-full border border-green-400/15 bg-green-400/[0.03] px-3 py-1.5 text-[7px] font-semibold text-green-400">
      ✓ {text}
    </span>
  );
}


export default Reports;