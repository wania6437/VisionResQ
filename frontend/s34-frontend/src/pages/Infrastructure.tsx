function Infrastructure() {
  const infrastructure = [
    ["Roads", "Transportation"],
    ["Bridges", "Transportation"],
    ["Buildings", "Residential / Public"],
    ["Hospitals", "Healthcare"],
    ["Schools", "Education"],
    ["Utilities", "Essential Services"],
  ];

  return (
    <main className="min-h-screen bg-[#080b0e] text-white">

      <section className="border-b border-white/[0.07] px-6 py-7 lg:px-8">

        <p className="text-[8px] font-bold uppercase tracking-[.25em] text-blue-400">
          Infrastructure Intelligence
        </p>

        <h1 className="mt-2 text-3xl font-black tracking-tight">
          Infrastructure Impact
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-white/40">
          Understand how disaster impact may affect critical
          infrastructure and essential services.
        </p>

      </section>


      <section className="p-6 lg:p-8">

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

          {infrastructure.map(([name, category]) => (

            <div
              key={name}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition hover:-translate-y-1 hover:border-blue-400/20 hover:bg-white/[0.04]"
            >

              <div className="flex items-center justify-between">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-lg text-blue-400">
                  ▦
                </div>

                <span className="rounded-full border border-white/10 px-3 py-1 text-[7px] uppercase tracking-wider text-white/20">
                  Pending
                </span>

              </div>

              <h2 className="mt-6 text-sm font-bold">
                {name}
              </h2>

              <p className="mt-1 text-[8px] uppercase tracking-wider text-white/25">
                {category}
              </p>

              <div className="mt-5 rounded-lg border border-dashed border-white/[0.08] bg-black/10 p-4">

                <p className="text-[9px] text-white/30">
                  Impact assessment will appear after imagery analysis.
                </p>

              </div>

            </div>

          ))}

        </div>


        <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <p className="text-[8px] uppercase tracking-[.2em] text-white/25">
                Infrastructure Overview
              </p>

              <h2 className="mt-1 text-sm font-bold">
                No infrastructure impact data available
              </h2>

              <p className="mt-2 max-w-xl text-[9px] leading-5 text-white/30">
                VisionResQ will identify infrastructure affected by the
                disaster and make those findings available to response
                decision-makers.
              </p>

            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-400/10 text-2xl text-blue-400">
              ▦
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Infrastructure;