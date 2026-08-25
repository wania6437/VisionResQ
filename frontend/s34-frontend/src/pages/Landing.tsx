import { useEffect, useState } from "react";
 
function Landing({ onEnter }: { onEnter: () => void })  {
   
  const [scanPosition, setScanPosition] = useState(8);

  useEffect(() => {
    const timer = setInterval(() => {
      setScanPosition((value) => (value >= 92 ? 8 : value + 1));
    }, 55);

    return () => clearInterval(timer);
  }, []);

  const workflow = [
    {
      number: "01",
      title: "Imagery",
      description:
        "Post-disaster imagery is collected from affected areas.",
      icon: "◉",
    },
    {
      number: "02",
      title: "AI Vision",
      description:
        "Vision models examine visual changes across the region.",
      icon: "✦",
    },
    {
      number: "03",
      title: "Damage Assessment",
      description:
        "Visible damage and infrastructure impact are assessed.",
      icon: "◆",
    },
    {
      number: "04",
      title: "Prioritization",
      description:
        "Affected areas are ranked according to response needs.",
      icon: "▲",
    },
    {
      number: "05",
      title: "Human Verification",
      description:
        "Responders validate important AI-generated findings.",
      icon: "✓",
    },
    {
      number: "06",
      title: "Response",
      description:
        "Decision-makers receive actionable response intelligence.",
      icon: "→",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05080b] text-white">

      {/* =====================================================
          GLOBAL BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none fixed inset-0 z-0">

        <div
          className="absolute inset-0 scale-105 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=2400&q=90')",
          }}
        />

        {/* Keep image visible */}
        <div className="absolute inset-0 bg-[#05080b]/45" />

        {/* Slight darkening toward left for text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05080b]/75 via-[#05080b]/35 to-[#05080b]/20" />

        {/* Bottom cinematic fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#05080b]/20 via-transparent to-[#05080b]/70" />

        {/* Orange atmospheric glow */}
        <div className="absolute right-[8%] top-[25%] h-[600px] w-[600px] rounded-full bg-orange-500/[0.08] blur-[150px]" />

      </div>

      {/* =====================================================
          ANIMATIONS
      ===================================================== */}

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            opacity: .35;
          }

          50% {
            opacity: 1;
          }
        }

        @keyframes radar {
          0% {
            transform: scale(.4);
            opacity: .8;
          }

          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-150%);
          }

          100% {
            transform: translateX(150%);
          }
        }

        @keyframes reveal {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .vision-float {
          animation: float 6s ease-in-out infinite;
        }

        .vision-pulse {
          animation: pulseGlow 2s ease-in-out infinite;
        }

        .vision-radar {
          animation: radar 3s ease-out infinite;
        }

        .vision-shimmer {
          animation: shimmer 2.5s ease-in-out infinite;
        }

        .vision-reveal {
          animation: reveal .9s ease-out both;
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* =====================================================
          CONTENT WRAPPER
      ===================================================== */}

      <div className="relative z-10">

        {/* ===================================================
            NAVBAR
        =================================================== */}

        <nav className="relative z-30 flex items-center justify-between border-b border-white/[0.08] bg-black/20 px-6 py-6 backdrop-blur-[3px] lg:px-14">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ff7a18] text-xl font-black text-black shadow-[0_0_35px_rgba(255,122,24,.35)]">
              V
            </div>

            <div>
              <div className="text-[17px] font-bold tracking-wide">
                VisionResQ
              </div>

              <div className="text-[8px] uppercase tracking-[.28em] text-white/45">
                Disaster Intelligence
              </div>
            </div>

          </div>

          <div className="hidden items-center gap-10 text-[11px] text-white/70 lg:flex">

            <a
              href="#problem"
              className="transition hover:text-white"
            >
              The Problem
            </a>

            <a
              href="#how"
              className="transition hover:text-white"
            >
              How It Works
            </a>

            <a
              href="#intelligence"
              className="transition hover:text-white"
            >
              Intelligence
            </a>

          </div>

          <button className="rounded-lg border border-white/20 bg-black/25 px-5 py-3 text-[10px] font-semibold backdrop-blur-xl transition hover:border-orange-400/50 hover:bg-orange-400/10">
            Command Center →
          </button>

        </nav>

        {/* ===================================================
            HERO
        =================================================== */}

        <section className="relative min-h-[calc(100vh-88px)] overflow-hidden">

          {/* subtle grid only over hero */}

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.8) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.8) 1px,transparent 1px)",
              backgroundSize: "70px 70px",
            }}
          />

          <div className="relative z-20 flex min-h-[calc(100vh-88px)] items-center px-6 pb-20 pt-16 lg:px-14">

            <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1fr_470px]">

              {/* HERO LEFT */}

              <div className="vision-reveal">

                <h1 className="max-w-4xl text-5xl font-black leading-[.95] tracking-[-.06em] sm:text-6xl lg:text-[78px]">

                  When disaster strikes,

                  <br />

                  <span className="text-white">
                    know where to act
                  </span>

                  <br />

                  <span className="text-orange-400">
                    first.
                  </span>

                </h1>

                <p className="mt-8 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">

                  VisionResQ transforms post-disaster imagery into
                  prioritized response intelligence — helping authorities
                  understand damage, identify critical zones and decide
                  where assistance should be prioritized first.

                </p>

                <div className="mt-9 flex flex-wrap gap-3">

                  <button
  onClick={onEnter}
  className="group rounded-lg bg-[#ff7a18] px-7 py-4 text-[11px] font-bold text-black shadow-[0_15px_50px_rgba(255,122,24,.28)] transition duration-300 hover:-translate-y-1 hover:bg-orange-400"
>

                    Enter Command Center

                    <span className="ml-3 inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>

                  </button>

                  <a
                    href="#how"
                    className="rounded-lg border border-white/25 bg-black/30 px-7 py-4 text-[11px] font-semibold backdrop-blur-xl transition hover:bg-white/10"
                  >
                    <span className="mr-2">▶</span>
                    See how it works
                  </a>

                </div>

                {/* NO AI DAMAGE ANALYSIS HERE */}

                <div className="mt-14 flex flex-wrap gap-7">

                  {[
                    ["24/7", "MONITORING"],
                    ["LIVE", "PRIORITY MAPPING"],
                    ["HITL", "HUMAN VERIFIED"],
                  ].map(([value, label], index) => (

                    <div
                      key={label}
                      className="flex items-center gap-6"
                    >

                      <div>

                        <div className="text-lg font-black">
                          {value}
                        </div>

                        <div className="mt-1 text-[7px] font-semibold uppercase tracking-[.18em] text-white/50">
                          {label}
                        </div>

                      </div>

                      {index < 2 && (
                        <div className="h-8 w-px bg-white/25" />
                      )}

                    </div>

                  ))}

                </div>

              </div>

              {/* =================================================
                  HERO VISUAL
              ================================================= */}

              <div className="relative hidden h-[560px] lg:block">

                <div className="vision-float absolute right-0 top-4 h-[440px] w-[390px] overflow-hidden rounded-2xl border border-white/25 bg-[#080d11]/65 shadow-[0_30px_100px_rgba(0,0,0,.7)] backdrop-blur-md">

                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-75"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=90')",
                    }}
                  />

                  <div className="absolute inset-0 bg-black/20" />

                  {/* Header */}

                  <div className="absolute left-5 right-5 top-5 z-20 flex items-center justify-between">

                    <div>

                      <div className="text-[7px] uppercase tracking-[.25em] text-white/60">
                        VisionResQ
                      </div>

                      <div className="mt-1 text-xs font-bold">
                        Post-Disaster Imagery
                      </div>

                    </div>

                    <div className="rounded-full border border-orange-400/30 bg-black/40 px-3 py-1.5 backdrop-blur">

                      <span className="text-[7px] font-bold uppercase tracking-wider text-orange-300">
                        Analysis Ready
                      </span>

                    </div>

                  </div>

                  {/* Scan */}

                  <div
                    className="absolute left-0 z-20 h-px w-full bg-orange-400 shadow-[0_0_25px_5px_rgba(255,122,24,.6)]"
                    style={{
                      top: `${scanPosition}%`,
                    }}
                  />

                  {/* Radar */}

                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">

                    <div className="vision-radar h-28 w-28 rounded-full border border-orange-400/50" />

                    <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-400 shadow-[0_0_25px_8px_rgba(255,122,24,.5)]" />

                  </div>

                  {/* Detection frames — visual only */}

                  <div className="absolute left-[18%] top-[30%] h-24 w-28 border border-orange-400/70">

                    <div className="absolute -left-px -top-5 border border-orange-400/40 bg-black/70 px-2 py-1 text-[7px] font-semibold text-orange-300 backdrop-blur">
                      AREA DETECTED
                    </div>

                  </div>

                  <div className="absolute right-[16%] top-[55%] h-20 w-24 border border-orange-300/60">

                    <div className="absolute -right-px -top-5 border border-orange-300/30 bg-black/70 px-2 py-1 text-[7px] font-semibold text-orange-200 backdrop-blur">
                      REGION
                    </div>

                  </div>

                  {/* Bottom */}

                  <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/15 bg-[#070a0d]/85 p-5 backdrop-blur-xl">

                    <div className="flex items-center justify-between">

                      <div>

                        <div className="text-[7px] uppercase tracking-[.2em] text-white/40">
                          Vision Engine
                        </div>

                        <div className="mt-1 text-sm font-bold">
                          Ready for analysis
                        </div>

                      </div>

                      <div className="flex items-center gap-2">

                        <span className="vision-pulse h-2 w-2 rounded-full bg-green-400" />

                        <span className="text-[8px] font-semibold text-green-400">
                          ONLINE
                        </span>

                      </div>

                    </div>

                    <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">

                      <div className="relative h-full w-full overflow-hidden rounded-full bg-white/10">

                        <div className="vision-shimmer absolute inset-y-0 w-1/3 bg-orange-400/70 blur-sm" />

                      </div>

                    </div>

                  </div>

                </div>

                {/* Floating concept card */}

                <div className="vision-float absolute -left-6 bottom-24 z-30 w-64 rounded-xl border border-white/20 bg-[#080d11]/90 p-5 shadow-2xl backdrop-blur-xl">

                  <div className="flex items-start justify-between">

                    <div>

                      <div className="text-[7px] uppercase tracking-[.2em] text-white/40">
                        Response intelligence
                      </div>

                      <div className="mt-1 text-xs font-bold">
                        Turning imagery into decisions
                      </div>

                    </div>

                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-400/10 text-orange-400">
                      →
                    </div>

                  </div>

                  <div className="mt-5 space-y-3">

                    {[
                      "Assess visible damage",
                      "Identify affected zones",
                      "Prioritize response",
                    ].map((item, index) => (

                      <div
                        key={item}
                        className="flex items-center gap-3"
                      >

                        <div className="flex h-6 w-6 items-center justify-center rounded-full border border-orange-400/20 bg-orange-400/[0.06] text-[7px] font-bold text-orange-400">
                          0{index + 1}
                        </div>

                        <span className="text-[9px] text-white/60">
                          {item}
                        </span>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ===================================================
            PROBLEM
        =================================================== */}

        <section
          id="problem"
          className="relative border-t border-white/[0.08] bg-black/15 px-6 py-32 backdrop-blur-[1px] lg:px-14"
        >

          <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-[.9fr_1.1fr]">

            <div>

              <div className="text-[9px] font-bold uppercase tracking-[.28em] text-orange-400">
                The Problem
              </div>

              <h2 className="mt-5 text-4xl font-black leading-[1.03] tracking-tight sm:text-6xl">

                The disaster has happened.

                <br />

                <span className="text-white/45">
                  Where should help go first?
                </span>

              </h2>

              <p className="mt-7 max-w-xl text-sm leading-7 text-white/70 sm:text-base">

                After a major disaster, authorities may face huge amounts
                of imagery and information from affected areas.

                <br />
                <br />

                The challenge is not simply detecting damage.

                <br />
                <br />

                <strong className="text-white">
                  The real challenge is deciding which affected areas
                  should receive attention first.
                </strong>

              </p>

            </div>

            <div className="relative">

              <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/40 p-5 shadow-2xl backdrop-blur-md">

                <div className="flex items-center justify-between">

                  <div>

                    <div className="text-[7px] uppercase tracking-[.2em] text-white/40">
                      Affected region
                    </div>

                    <div className="mt-1 text-sm font-bold">
                      Response overview
                    </div>

                  </div>

                  <div className="rounded-full border border-orange-400/20 bg-orange-400/10 px-3 py-1">

                    <span className="text-[7px] font-bold text-orange-300">
                      ASSESSMENT
                    </span>

                  </div>

                </div>

                <div className="relative mt-5 h-80 overflow-hidden rounded-xl border border-white/[0.1]">

                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-70"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=85')",
                    }}
                  />

                  <div className="absolute inset-0 bg-black/25" />

                  <div
                    className="absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
                      backgroundSize: "35px 35px",
                    }}
                  />

                  <div className="absolute left-[30%] top-[28%] h-16 w-16 rounded-full border border-orange-400/50">

                    <div className="vision-radar absolute inset-0 rounded-full border border-orange-400/30" />

                    <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-400" />

                  </div>

                  <div className="absolute right-[25%] top-[45%] h-12 w-12 rounded-full border border-orange-300/50">

                    <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300" />

                  </div>

                  <div className="absolute bottom-4 left-4 rounded-lg border border-white/10 bg-black/70 px-4 py-3 backdrop-blur-xl">

                    <div className="text-[7px] uppercase tracking-wider text-white/40">
                      Multiple affected zones
                    </div>

                    <div className="mt-1 text-[10px] font-bold">
                      Requires prioritization
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ===================================================
            HOW IT WORKS
        =================================================== */}

        <section
          id="how"
          className="relative border-t border-white/[0.08] bg-black/20 px-6 py-32 backdrop-blur-[1px] lg:px-14"
        >

          <div className="mx-auto max-w-7xl">

            <div className="max-w-3xl">

              <div className="text-[9px] font-bold uppercase tracking-[.28em] text-orange-400">
                How VisionResQ works
              </div>

              <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">

                From imagery

                <span className="text-white/45">
                  {" "}to response intelligence.
                </span>

              </h2>

            </div>

            <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-3">

              {workflow.map((item) => (

                <div
                  key={item.number}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.12] bg-black/35 p-6 shadow-xl backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-orange-400/30 hover:bg-black/50"
                >

                  <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange-500/0 blur-3xl transition duration-500 group-hover:bg-orange-500/10" />

                  <div className="relative">

                    <div className="flex items-center justify-between">

                      <span className="text-[9px] font-black tracking-[.2em] text-orange-400">
                        {item.number}
                      </span>

                      <span className="text-xl text-white/30 transition group-hover:text-orange-400">
                        {item.icon}
                      </span>

                    </div>

                    <div className="mt-14">

                      <h3 className="text-base font-bold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-white/55">
                        {item.description}
                      </p>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </section>


        {/* ===================================================
            INTELLIGENCE
        =================================================== */}

        <section
          id="intelligence"
          className="relative border-t border-white/[0.08] bg-black/15 px-6 py-32 backdrop-blur-[1px] lg:px-14"
        >

          <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-[.9fr_1.1fr]">

            <div>

              <div className="text-[9px] font-bold uppercase tracking-[.28em] text-orange-400">
                Priority Intelligence
              </div>

              <h2 className="mt-5 text-4xl font-black leading-[1.03] sm:text-6xl">

                Not just damage detection.

                <br />

                <span className="text-white/45">
                  Know where to act first.
                </span>

              </h2>

              <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 sm:text-base">

                VisionResQ converts damage observations into a geographic
                priority view, helping decision-makers understand where
                limited emergency resources may be needed first.

              </p>

              <div className="mt-9 space-y-4">

                {[
                  "Damage severity assessment",
                  "Affected-zone prioritization",
                  "Infrastructure impact visibility",
                  "Human verification before action",
                ].map((item, index) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-orange-400/20 bg-orange-400/[0.08] text-[8px] font-bold text-orange-400">
                      0{index + 1}
                    </span>

                    <span className="text-xs text-white/65">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* FUTURE COMMAND CENTER PREVIEW */}

            <div className="relative">

              <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/45 p-5 shadow-2xl backdrop-blur-md">

                <div className="flex items-center justify-between border-b border-white/[0.1] pb-5">

                  <div>

                    <div className="text-[7px] uppercase tracking-[.22em] text-white/40">
                      VisionResQ Command Center
                    </div>

                    <div className="mt-1 text-sm font-bold">
                      Priority Mapping
                    </div>

                  </div>

                  <div className="rounded-full border border-orange-400/20 bg-orange-400/[0.08] px-3 py-1">

                    <span className="text-[7px] font-bold uppercase tracking-wider text-orange-300">
                      Awaiting Analysis
                    </span>

                  </div>

                </div>

                <div className="relative mt-5 h-[350px] overflow-hidden rounded-xl border border-white/[0.1] bg-[#06090c]">

                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-65"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=85')",
                    }}
                  />

                  <div className="absolute inset-0 bg-black/35" />

                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
                      backgroundSize: "38px 38px",
                    }}
                  />

                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">

                    <div className="relative mx-auto flex h-20 w-20 items-center justify-center">

                      <div className="vision-radar absolute inset-0 rounded-full border border-orange-400/30" />

                      <div className="h-3 w-3 rounded-full bg-orange-400 shadow-[0_0_25px_8px_rgba(255,122,24,.35)]" />

                    </div>

                    <div className="mt-4 text-xs font-bold">
                      Ready for disaster imagery
                    </div>

                    <div className="mt-1 text-[8px] text-white/45">
                      AI analysis will generate priority zones here
                    </div>

                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex justify-between">

                    <div className="rounded-lg border border-white/10 bg-black/70 px-4 py-3 backdrop-blur-xl">

                      <div className="text-[7px] uppercase tracking-wider text-white/35">
                        Input
                      </div>

                      <div className="mt-1 text-[9px] font-semibold">
                        Disaster imagery
                      </div>

                    </div>

                    <div className="rounded-lg border border-white/10 bg-black/70 px-4 py-3 text-right backdrop-blur-xl">

                      <div className="text-[7px] uppercase tracking-wider text-white/35">
                        Output
                      </div>

                      <div className="mt-1 text-[9px] font-semibold">
                        Priority intelligence
                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ===================================================
            FINAL CTA
        =================================================== */}

        <section className="relative overflow-hidden border-t border-white/[0.08] bg-black/25 px-6 py-40 backdrop-blur-[1px] lg:px-14">

          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/[0.09] blur-[140px]" />

          <div className="relative mx-auto max-w-4xl text-center">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff7a18] text-xl font-black text-black shadow-[0_0_40px_rgba(255,122,24,.25)]">
              V
            </div>

            <div className="mt-6 text-[9px] font-bold uppercase tracking-[.3em] text-orange-400">
              VisionResQ
            </div>

            <h2 className="mt-5 text-4xl font-black tracking-[-.05em] sm:text-7xl">

              See the damage.

              <br />

              <span className="text-white/45">
                Know where to act first.
              </span>

            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/55">
              Transform post-disaster imagery into prioritized,
              human-verified response intelligence.
            </p>

            <button 
                 onClick={onEnter}
                 className="group mt-9 rounded-lg bg-[#ff7a18] px-7 py-4 text-[11px] font-bold text-black shadow-[0_15px_50px_rgba(255,122,24,.22)] transition duration-300 hover:-translate-y-1 hover:bg-orange-400">

              Enter VisionResQ

              <span className="ml-3 inline-block transition group-hover:translate-x-1">
                →
              </span>

            </button>

          </div>

        </section>


        {/* ===================================================
            FOOTER
        =================================================== */}

        <footer className="border-t border-white/[0.08] bg-black/35 px-6 py-7 backdrop-blur-md lg:px-14">

          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 sm:flex-row">

            <div className="text-[8px] font-semibold uppercase tracking-[.18em] text-white/35">
              VisionResQ · AI-powered post-disaster intelligence
            </div>

            <div className="text-[8px] text-white/35">
              Human-in-the-loop response intelligence
            </div>

          </div>

        </footer>

      </div>

    </main>
  );
}

export default Landing;