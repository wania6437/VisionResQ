import { useState } from "react";

type FindingStatus = "Pending" | "Verified" | "Rejected";

type Finding = {
  id: string;
  location: string;
  finding: string;
  severity: "Critical" | "High" | "Medium";
  confidence: string;
  evidence: string;
  status: FindingStatus;
  remarks: string;
};

const initialFindings: Finding[] = [
  {
    id: "OBS-001",
    location: "NH-16 — Zone 03",
    finding: "Road appears blocked by debris",
    severity: "Critical",
    confidence: "94%",
    evidence: "Post-disaster imagery",
    status: "Pending",
    remarks: "",
  },
  {
    id: "OBS-002",
    location: "Zone 01 — Hospital Road",
    finding: "Emergency access partially restricted",
    severity: "High",
    confidence: "87%",
    evidence: "Post-disaster imagery",
    status: "Pending",
    remarks: "",
  },
];

function Verification() {
  const [findings, setFindings] = useState<Finding[]>(initialFindings);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialFindings[0]?.id ?? null
  );

  const selectedFinding = findings.find(
    (finding) => finding.id === selectedId
  );

  const pendingCount = findings.filter(
    (finding) => finding.status === "Pending"
  ).length;

  const verifiedCount = findings.filter(
    (finding) => finding.status === "Verified"
  ).length;

  const rejectedCount = findings.filter(
    (finding) => finding.status === "Rejected"
  ).length;

  const updateStatus = (status: FindingStatus) => {
    if (!selectedId) return;

    setFindings((current) =>
      current.map((finding) =>
        finding.id === selectedId
          ? { ...finding, status }
          : finding
      )
    );
  };

  const updateRemarks = (remarks: string) => {
    if (!selectedId) return;

    setFindings((current) =>
      current.map((finding) =>
        finding.id === selectedId
          ? { ...finding, remarks }
          : finding
      )
    );
  };

  return (
    <main className="min-h-screen bg-[#080b0e] text-white">

      {/* HEADER */}

      <section className="border-b border-white/[0.07] px-6 py-7 lg:px-8">

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <div>
            <p className="text-[8px] font-bold uppercase tracking-[.25em] text-green-400">
              Human-in-the-Loop
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight">
              Field Verification
            </h1>

            <p className="mt-2 max-w-2xl text-sm text-white/40">
              Review AI findings, validate evidence and confirm
              operational observations before response decisions.
            </p>
          </div>

          <div className="flex gap-2">

            <StatusBadge
              label="Pending"
              value={pendingCount}
              type="pending"
            />

            <StatusBadge
              label="Verified"
              value={verifiedCount}
              type="verified"
            />

            <StatusBadge
              label="Rejected"
              value={rejectedCount}
              type="rejected"
            />

          </div>

        </div>

      </section>


      {/* MAIN */}

      <section className="p-6 lg:p-8">

        <div className="grid gap-5 xl:grid-cols-[1fr_420px]">


          {/* FINDINGS QUEUE */}

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">

            <div className="border-b border-white/[0.07] px-5 py-4">

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Verification Queue
              </p>

              <h2 className="mt-1 text-sm font-bold">
                AI findings requiring human review
              </h2>

            </div>


            <div className="space-y-3 p-5">

              {findings.map((finding) => {

                const selected = finding.id === selectedId;

                return (
                  <button
                    key={finding.id}
                    type="button"
                    onClick={() => setSelectedId(finding.id)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-orange-400/30 bg-orange-400/[0.04]"
                        : "border-white/[0.07] bg-black/10 hover:border-white/15"
                    }`}
                  >

                    <div className="flex items-start justify-between gap-4">

                      <div className="min-w-0">

                        <div className="flex items-center gap-2">

                          <span className="text-[8px] font-bold text-orange-400">
                            {finding.id}
                          </span>

                          <SeverityBadge severity={finding.severity} />

                        </div>

                        <p className="mt-2 text-xs font-semibold">
                          {finding.finding}
                        </p>

                        <p className="mt-1 text-[8px] text-white/30">
                          {finding.location}
                        </p>

                      </div>

                      <VerificationBadge status={finding.status} />

                    </div>

                  </button>
                );
              })}

            </div>

          </div>


          {/* REVIEW PANEL */}

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">

            <div className="border-b border-white/[0.07] px-5 py-4">

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Review Finding
              </p>

              <h2 className="mt-1 text-sm font-bold">
                Human verification
              </h2>

            </div>


            {selectedFinding ? (

              <div className="p-5">

                <div className="rounded-xl border border-white/[0.07] bg-black/15 p-4">

                  <div className="flex items-center justify-between">

                    <span className="text-[8px] font-bold text-orange-400">
                      {selectedFinding.id}
                    </span>

                    <VerificationBadge
                      status={selectedFinding.status}
                    />

                  </div>

                  <h3 className="mt-4 text-sm font-bold">
                    {selectedFinding.finding}
                  </h3>

                  <p className="mt-1 text-[9px] text-white/30">
                    {selectedFinding.location}
                  </p>

                </div>


                {/* EVIDENCE */}

                <div className="mt-5 grid grid-cols-2 gap-3">

                  <InfoCard
                    label="AI confidence"
                    value={selectedFinding.confidence}
                  />

                  <InfoCard
                    label="Evidence"
                    value={selectedFinding.evidence}
                  />

                </div>


                {/* REMARKS */}

                <div className="mt-5">

                  <label className="text-[8px] font-semibold uppercase tracking-[.2em] text-white/25">
                    Field remarks
                  </label>

                  <textarea
                    value={selectedFinding.remarks}
                    onChange={(event) =>
                      updateRemarks(event.target.value)
                    }
                    placeholder="Add field verification remarks..."
                    className="mt-2 h-24 w-full resize-none rounded-xl border border-white/[0.08] bg-black/20 p-3 text-[9px] text-white outline-none placeholder:text-white/20 focus:border-orange-400/30"
                  />

                </div>


                {/* ACTIONS */}

                <div className="mt-5 grid grid-cols-2 gap-3">

                  <button
                    type="button"
                    onClick={() => updateStatus("Rejected")}
                    className="rounded-lg border border-red-400/20 bg-red-400/[0.04] px-4 py-3 text-[9px] font-bold text-red-400 transition hover:bg-red-400/10"
                  >
                    Reject Finding
                  </button>

                  <button
                    type="button"
                    onClick={() => updateStatus("Verified")}
                    className="rounded-lg bg-green-400 px-4 py-3 text-[9px] font-bold text-black transition hover:bg-green-300"
                  >
                    Verify Finding
                  </button>

                </div>

              </div>

            ) : (

              <div className="flex min-h-[420px] items-center justify-center p-6 text-center">

                <div>
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05] text-xl text-white/20">
                    ✓
                  </div>

                  <p className="mt-4 text-xs font-semibold">
                    No finding selected
                  </p>

                  <p className="mt-2 text-[9px] text-white/25">
                    Select a finding from the verification queue.
                  </p>
                </div>

              </div>

            )}

          </div>

        </div>


        {/* VERIFICATION FLOW */}

        <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

          <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
            Verification Process
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-4">

            <VerifyStep
              number="01"
              title="Review"
              text="Inspect the AI finding."
            />

            <VerifyStep
              number="02"
              title="Validate"
              text="Compare available evidence."
            />

            <VerifyStep
              number="03"
              title="Confirm"
              text="Verify or reject the finding."
            />

            <VerifyStep
              number="04"
              title="Respond"
              text="Use verified intelligence."
            />

          </div>

        </div>


        {/* HUMAN OVERSIGHT */}

        <div className="mt-5 rounded-2xl border border-green-400/15 bg-green-400/[0.03] p-5">

          <div className="flex items-center gap-2">

            <span className="h-2 w-2 rounded-full bg-green-400" />

            <span className="text-[8px] font-bold uppercase tracking-[.2em] text-green-400">
              Human oversight active
            </span>

          </div>

          <p className="mt-3 max-w-3xl text-[9px] leading-5 text-white/35">
            Verification actions are currently stored in frontend
            state. They can later be connected to the backend
            verification API without changing this interface.
          </p>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({
  label,
  value,
  type,
}: {
  label: string;
  value: number;
  type: "pending" | "verified" | "rejected";
}) {
  const styles = {
    pending: "border-orange-400/20 text-orange-400",
    verified: "border-green-400/20 text-green-400",
    rejected: "border-red-400/20 text-red-400",
  };

  return (
    <div
      className={`rounded-lg border px-3 py-2 ${styles[type]}`}
    >
      <p className="text-[7px] uppercase tracking-wider opacity-60">
        {label}
      </p>

      <p className="mt-0.5 text-sm font-black">
        {value}
      </p>
    </div>
  );
}


/* =========================================================
   SEVERITY BADGE
========================================================= */

function SeverityBadge({
  severity,
}: {
  severity: Finding["severity"];
}) {
  const styles = {
    Critical: "bg-red-400/10 text-red-400",
    High: "bg-orange-400/10 text-orange-400",
    Medium: "bg-blue-400/10 text-blue-400",
  };

  return (
    <span
      className={`rounded-full px-2 py-1 text-[6px] font-bold uppercase tracking-wider ${styles[severity]}`}
    >
      {severity}
    </span>
  );
}


/* =========================================================
   VERIFICATION BADGE
========================================================= */

function VerificationBadge({
  status,
}: {
  status: FindingStatus;
}) {
  const styles = {
    Pending: "border-orange-400/20 text-orange-400",
    Verified: "border-green-400/20 text-green-400",
    Rejected: "border-red-400/20 text-red-400",
  };

  return (
    <span
      className={`shrink-0 rounded-full border px-2.5 py-1 text-[6px] font-bold uppercase tracking-wider ${styles[status]}`}
    >
      {status}
    </span>
  );
}


/* =========================================================
   INFO CARD
========================================================= */

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-black/10 p-3">

      <p className="text-[7px] uppercase tracking-[.15em] text-white/25">
        {label}
      </p>

      <p className="mt-2 text-[10px] font-bold text-white/70">
        {value}
      </p>

    </div>
  );
}


/* =========================================================
   VERIFY STEP
========================================================= */

function VerifyStep({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-3 rounded-xl border border-white/[0.06] bg-black/10 p-4">

      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-400/10 text-[8px] font-bold text-green-400">
        {number}
      </span>

      <div>

        <p className="text-[10px] font-semibold">
          {title}
        </p>

        <p className="mt-1 text-[8px] text-white/30">
          {text}
        </p>

      </div>

    </div>
  );
}


export default Verification;