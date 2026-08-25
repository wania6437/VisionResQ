function PriorityZones() {
  const criteria = [
    "Damage severity",
    "Population impact",
    "Critical infrastructure",
    "Accessibility",
    "Human verification",
  ];

  return (
    <main className="min-h-screen bg-[#080b0e] text-white">

      <section className="border-b border-white/[0.07] px-6 py-7 lg:px-8">

        <p className="text-[8px] font-bold uppercase tracking-[.25em] text-orange-400">
          Response Intelligence
        </p>

        <h1 className="mt-2 text-3xl font-black tracking-tight">
          Priority Zones
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-white/40">
          Identify which affected areas should receive attention first
          after disaster impact assessment.
        </p>

      </section>


      <section className="p-6 lg:p-8">

        <div className="grid gap-5 xl:grid-cols-[1fr_360px]">

          {/* PRIORITY LIST */}

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025]">

            <div className="border-b border-white/[0.07] px-5 py-4">

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Ranked Response Areas
              </p>

              <h2 className="mt-1 text-sm font-bold">
                Priority assessment
              </h2>

            </div>


            <div className="p-5">

              <div className="rounded-xl border border-dashed border-white/10 bg-black/20 px-6 py-16 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-400/10 text-2xl text-orange-400">
                  ◆
                </div>

                <h3 className="mt-5 text-sm font-bold">
                  No priority zones yet
                </h3>

                <p className="mx-auto mt-2 max-w-md text-[9px] leading-5 text-white/30">
                  VisionResQ will rank affected areas after the AI
                  damage assessment has been completed.
                </p>

              </div>

            </div>

          </div>


          {/* PRIORITY LOGIC */}

          <div className="space-y-5">

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5">

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Priority Logic
              </p>

              <h2 className="mt-1 text-sm font-bold">
                What influences priority?
              </h2>

              <div className="mt-5 space-y-3">

                {criteria.map((item, index) => (

                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-black/10 p-3"
                  >

                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-400/10 text-[8px] font-bold text-orange-400">
                      0{index + 1}
                    </span>

                    <span className="text-[9px] text-white/50">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </div>


            <div className="rounded-2xl border border-orange-400/15 bg-orange-400/[0.03] p-5">

              <div className="flex items-center gap-3">

                <span className="h-2 w-2 rounded-full bg-orange-400" />

                <span className="text-[8px] font-bold uppercase tracking-[.2em] text-orange-400">
                  Human-in-the-loop
                </span>

              </div>

              <p className="mt-4 text-[9px] leading-5 text-white/35">
                Priority recommendations are intended to support
                decision-makers. Important findings can be reviewed
                before operational action.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default PriorityZones;