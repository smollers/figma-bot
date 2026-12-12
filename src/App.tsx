import { useEffect, useRef, useState, type PointerEvent } from "react";
import DashboardPage from "./Dashboard";

type IconName = "orbit" | "discord" | "arrow" | "help" | "shield" | "close";

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  if (name === "discord") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52c-.21.38-.45.87-.62 1.27a18.3 18.3 0 0 0-5.62 0 13 13 0 0 0-.63-1.27 19.9 19.9 0 0 0-4.89 1.53C.58 8.95-.25 13.41.17 17.81a19.8 19.8 0 0 0 6 3.02c.49-.66.93-1.35 1.31-2.08-.72-.27-1.4-.6-2.05-.98l.5-.39c3.95 1.83 8.24 1.83 12.14 0l.5.39c-.65.38-1.33.71-2.05.98.38.73.82 1.42 1.31 2.08a19.8 19.8 0 0 0 6-3.02c.5-5.1-.84-9.52-3.51-13.44ZM8.02 15.1c-1.18 0-2.14-1.09-2.14-2.41 0-1.33.95-2.42 2.14-2.42 1.2 0 2.16 1.1 2.14 2.42 0 1.32-.95 2.41-2.14 2.41Zm7.96 0c-1.18 0-2.14-1.09-2.14-2.41 0-1.33.95-2.42 2.14-2.42 1.2 0 2.16 1.1 2.14 2.42 0 1.32-.94 2.41-2.14 2.41Z" />
      </svg>
    );
  }
  const paths = {
    orbit: (
      <>
        <circle cx="12" cy="12" r="5.2" />
        <ellipse cx="12" cy="12" rx="10.1" ry="4.1" transform="rotate(-40 12 12)" />
        <circle cx="19.2" cy="5.9" r="1.5" fill="currentColor" stroke="none" />
      </>
    ),
    arrow: (
      <>
        <path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 0 1 5 .2c0 1.8-2.5 2-2.5 3.4M12 16h.01" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z" />
        <path d="m9.2 12 1.9 1.9 3.7-4" />
      </>
    ),
    close: <path d="m6 6 12 12M18 6 6 18" />,
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const stars = Array.from({ length: 96 }, (_, i) => ({
  x: 24 + ((i * 149 + i * i * 7) % 575),
  y: 24 + ((i * 79 + i * i * 11) % 373),
  r: i % 11 === 0 ? 1.1 : 0.55,
  opacity: 0.15 + (i % 6) * 0.095,
}));
const orbitRings = [156, 179, 203, 225, 250];

function OrbitalArtwork() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 624 420"
      className="mx-auto h-auto w-full max-w-[680px] overflow-visible"
    >
      <defs>
        <radialGradient id="halo">
          <stop stopColor="#8971eb" stopOpacity=".27" />
          <stop offset=".48" stopColor="#665392" stopOpacity=".17" />
          <stop offset="1" stopColor="#191722" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="planet" cx="76%" cy="16%" r="87%">
          <stop stopColor="#c6c2d3" />
          <stop offset=".16" stopColor="#736d83" />
          <stop offset=".35" stopColor="#35313e" />
          <stop offset=".64" stopColor="#131217" />
          <stop offset="1" stopColor="#08080a" />
        </radialGradient>
        <linearGradient id="rim" x1="0" x2="1" y1="1" y2="0" gradientUnits="objectBoundingBox">
          <stop stopColor="#111016" />
          <stop offset=".52" stopColor="#514961" />
          <stop offset=".83" stopColor="#ddd6fa" />
          <stop offset="1" stopColor="#645d78" />
        </linearGradient>
        <linearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor="#464058" stopOpacity=".3" />
          <stop offset=".32" stopColor="#a197b9" stopOpacity=".68" />
          <stop offset=".68" stopColor="#766887" stopOpacity=".28" />
          <stop offset="1" stopColor="#b4a7d0" stopOpacity=".65" />
        </linearGradient>
        <filter id="shine" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="texture" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".62"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <clipPath id="planet-clip">
          <circle cx="312" cy="210" r="112" />
        </clipPath>
      </defs>
      <ellipse cx="312" cy="210" rx="286" ry="202" fill="url(#halo)" />
      <g fill="#c9bedc">
        {stars.map((star, i) => (
          <circle key={i} cx={star.x} cy={star.y} r={star.r} opacity={star.opacity} />
        ))}
      </g>
      <g stroke="#857a9a" fill="none" opacity=".24">
        <circle cx="312" cy="210" r="147" strokeDasharray="2 6" />
        <circle cx="312" cy="210" r="180" />
        <path d="M49 210h526M312 18v384" strokeDasharray="2 8" />
      </g>
      <g
        className="motion-safe:animate-[orbital-drift_9s_ease-in-out_infinite]"
        style={{ transformOrigin: "312px 210px" }}
      >
        <g transform="rotate(-27 312 210)" fill="none" stroke="url(#ring)">
          {orbitRings.map((radius, i) => (
            <ellipse
              key={radius}
              cx="312"
              cy="210"
              rx={radius}
              ry={53 + i * 16}
              strokeWidth={i === 2 ? 1.1 : 0.75}
            />
          ))}
        </g>
        <circle
          cx="312"
          cy="210"
          r="115"
          fill="none"
          stroke="#ab8cff"
          strokeOpacity=".26"
          strokeWidth="3"
          filter="url(#shine)"
        />
        <circle
          cx="312"
          cy="210"
          r="112"
          fill="url(#planet)"
          stroke="url(#rim)"
          strokeWidth="1.25"
        />
        <g clipPath="url(#planet-clip)" opacity=".2" style={{ mixBlendMode: "soft-light" }}>
          <path d="M199 97h226v226H199z" filter="url(#texture)" />
        </g>
        <g transform="rotate(-27 312 210)" fill="none" stroke="url(#ring)">
          {orbitRings.map((radius, i) => (
            <path
              key={radius}
              d={`M ${312 - radius} 210 a ${radius} ${53 + i * 16} 0 0 0 ${radius * 2} 0`}
              strokeWidth={i === 2 ? 1.25 : 0.8}
            />
          ))}
        </g>
        <g fill="#b5a0ff">
          <circle cx="139" cy="274" r="9" opacity=".7" filter="url(#shine)" />
          <circle cx="139" cy="274" r="3.1" />
          <circle cx="489" cy="134" r="8" opacity=".8" filter="url(#shine)" />
          <circle cx="489" cy="134" r="2.8" />
          <circle cx="409" cy="218" r="2.3" />
          <circle cx="234" cy="300" r="1.8" />
        </g>
      </g>
      <g fill="#e0d7ff" className="motion-safe:animate-[starlight_5s_ease-in-out_infinite]">
        <path d="M457 69q.8 7.2 8 8-7.2.8-8 8-.8-7.2-8-8 7.2-.8 8-8ZM161 116q.5 4.5 5 5-4.5.5-5 5-.5-4.5-5-5 4.5-.5 5-5ZM478 297q.6 5.4 6 6-5.4.6-6 6-.6-5.4-6-6 5.4-.6 6-6Z" />
      </g>
    </svg>
  );
}

function MeteorStream() {
  const meteors = [
    { delay: "-1.5s", duration: "7.5s", size: 2.4 },
    { delay: "-5.8s", duration: "9.2s", size: 1.8 },
    { delay: "-3.2s", duration: "11s", size: 1.4 },
    { delay: "-8.6s", duration: "12.5s", size: 1.1 },
  ];

  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 820"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible sm:block"
      >
        <defs>
          <linearGradient id="meteor-line" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#8e70e9" stopOpacity="0" />
            <stop offset=".24" stopColor="#a993ee" stopOpacity=".28" />
            <stop offset=".68" stopColor="#d3c7ff" stopOpacity=".5" />
            <stop offset="1" stopColor="#a789f2" stopOpacity="0" />
          </linearGradient>
          <filter id="meteor-glow" x="-300%" y="-300%" width="700%" height="700%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
        </defs>
        <path
          d="M-80 720 C 230 250, 690 110, 1510 265"
          fill="none"
          stroke="url(#meteor-line)"
          strokeWidth="1"
          strokeDasharray="1 11"
          strokeLinecap="round"
        />
        <path
          d="M-60 742 C 260 292, 720 135, 1490 290"
          fill="none"
          stroke="url(#meteor-line)"
          strokeWidth=".6"
          strokeDasharray=".5 18"
          strokeLinecap="round"
          opacity=".45"
        />
        {meteors.map((meteor) => (
          <g key={meteor.delay} className="meteor-comet">
            <circle r={meteor.size * 3.6} fill="#a886ff" opacity=".24" filter="url(#meteor-glow)">
              <animateMotion
                dur={meteor.duration}
                begin={meteor.delay}
                repeatCount="indefinite"
                path="M-80 720 C 230 250, 690 110, 1510 265"
              />
            </circle>
            <circle r={meteor.size} fill="#eee9ff">
              <animateMotion
                dur={meteor.duration}
                begin={meteor.delay}
                repeatCount="indefinite"
                path="M-80 720 C 230 250, 690 110, 1510 265"
              />
            </circle>
          </g>
        ))}
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 412 917"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible sm:hidden"
      >
        <defs>
          <linearGradient id="meteor-line-mobile" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#8e70e9" stopOpacity="0" />
            <stop offset=".38" stopColor="#b29cf4" stopOpacity=".3" />
            <stop offset=".72" stopColor="#d3c7ff" stopOpacity=".42" />
            <stop offset="1" stopColor="#a789f2" stopOpacity="0" />
          </linearGradient>
          <filter id="meteor-glow-mobile" x="-300%" y="-300%" width="700%" height="700%">
            <feGaussianBlur stdDeviation="2.5" />
          </filter>
        </defs>
        <path
          d="M-35 725 C 85 560, 280 525, 452 665"
          fill="none"
          stroke="url(#meteor-line-mobile)"
          strokeWidth=".8"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
        <path
          d="M-20 745 C 110 585, 295 550, 440 685"
          fill="none"
          stroke="url(#meteor-line-mobile)"
          strokeWidth=".5"
          strokeDasharray=".5 17"
          strokeLinecap="round"
          opacity=".38"
        />
        {meteors.slice(0, 2).map((meteor) => (
          <g key={`mobile-${meteor.delay}`} className="meteor-comet">
            <circle
              r={meteor.size * 3}
              fill="#a886ff"
              opacity=".2"
              filter="url(#meteor-glow-mobile)"
            >
              <animateMotion
                dur={meteor.duration}
                begin={meteor.delay}
                repeatCount="indefinite"
                path="M-35 725 C 85 560, 280 525, 452 665"
              />
            </circle>
            <circle r={meteor.size * 0.85} fill="#eee9ff">
              <animateMotion
                dur={meteor.duration}
                begin={meteor.delay}
                repeatCount="indefinite"
                path="M-35 725 C 85 560, 280 525, 452 665"
              />
            </circle>
          </g>
        ))}
      </svg>
    </>
  );
}

const panels = {
  login: {
    title: "Discord sign-in preview",
    body: "This preview isn’t connected to a Discord application yet. No Discord credentials or server data are requested.",
  },
  help: {
    title: "Need help signing in?",
    body: "Once Discord sign-in is connected, use the account you use to manage your server. If a server doesn’t appear, check that your Discord account has permission to manage it.",
  },
  privacy: {
    title: "Privacy",
    body: "This preview does not connect to Discord, collect credentials, or access your server data.",
  },
  terms: {
    title: "Terms",
    body: "Orbit is currently a dashboard preview. It does not connect to or make changes to any Discord server.",
  },
};

function HelpPage({ onBack }: { onBack: () => void }) {
  const sections = [
    { id: "getting-started", label: "Getting started" },
    { id: "discord-sign-in", label: "Discord sign-in" },
    { id: "server-access", label: "Server access" },
    { id: "troubleshooting", label: "Troubleshooting" },
  ];

  return (
    <div className="min-h-svh bg-[#0b0a0e] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0a0ee8] backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={onBack}
            className="group flex cursor-pointer items-center gap-3 rounded-lg text-left"
            aria-label="Return to sign in"
          >
            <span className="grid size-9 place-items-center rounded-[10px] border border-white/15 bg-white/5 text-[#d6c8ff] transition-colors group-hover:bg-white/10">
              <Icon name="orbit" className="size-[22px]" />
            </span>
            <span className="font-display text-[23px] leading-none font-bold tracking-[-.04em]">
              orbit<span className="text-[#b8a2ff]">.</span>
            </span>
            <span className="ml-1 hidden border-l border-white/15 pl-4 font-mono text-[11px] tracking-[.15em] text-[#aaa2b6] sm:inline">
              DOCUMENTATION
            </span>
          </button>
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-3 text-sm font-semibold text-[#d7d0df] transition hover:border-white/20 hover:bg-white/5 hover:text-white"
          >
            <Icon
              name="arrow"
              className="size-4 rotate-180 transition-transform group-hover:-translate-x-0.5"
            />
            <span className="hidden sm:inline">Back to sign in</span>
            <span className="sm:hidden">Back</span>
          </button>
        </div>
      </header>

      <main className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_12%,#2a213d_0%,transparent_38%),linear-gradient(#b2a5cd0a_1px,transparent_1px),linear-gradient(90deg,#b2a5cd0a_1px,transparent_1px)] bg-size-[auto,52px_52px,52px_52px]"
        />
        <section className="border-b border-white/10 px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-[1224px]">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#b5a0ff]/25 bg-[#a98bff]/10 px-3 py-1.5 font-mono text-[11px] tracking-[.15em] text-[#d7caff]">
              <span className="size-1.5 rounded-full bg-[#baa4ff] shadow-[0_0_9px_#aa8cff]" />
              ORBIT SUPPORT
            </div>
            <h1 className="max-w-3xl font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[.98] font-bold tracking-[-.07em]">
              How can we help<span className="text-[#9274e9]">?</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#bdb6c8] sm:text-lg">
              Everything you need to sign in, connect your server, and get to mission control.
            </p>
          </div>
        </section>

        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-16">
          <aside className="lg:sticky lg:top-[104px] lg:self-start">
            <p className="mb-3 font-mono text-[10px] tracking-[.17em] text-[#8f859d]">
              ON THIS PAGE
            </p>
            <nav
              aria-label="Documentation sections"
              className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible"
            >
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex min-h-11 shrink-0 items-center gap-3 rounded-lg border border-white/8 px-3 text-sm text-[#bdb6c8] transition hover:border-[#9d83dd]/35 hover:bg-[#9d83dd]/8 hover:text-white lg:border-transparent"
                >
                  <span className="font-mono text-[10px] text-[#8771bc]">0{index + 1}</span>
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0 max-w-[820px]">
            <section id="getting-started" className="scroll-mt-28 border-b border-white/10 pb-12">
              <p className="font-mono text-[11px] tracking-[.16em] text-[#a992e4]">
                01 / GETTING STARTED
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-.04em] sm:text-4xl">
                Enter mission control
              </h2>
              <p className="mt-5 leading-7 text-[#bdb6c8]">
                Orbit uses your Discord account to identify you and confirm which server you can
                manage. You do not need to create or remember a separate Orbit password.
              </p>
              <ol className="mt-7 grid gap-3 sm:grid-cols-3">
                {[
                  "Choose Continue with Discord",
                  "Approve Discord access",
                  "Open your dashboard",
                ].map((step, index) => (
                  <li key={step} className="rounded-xl border border-white/10 bg-white/[.035] p-4">
                    <span className="font-mono text-[10px] text-[#a992e4]">STEP 0{index + 1}</span>
                    <p className="mt-2 text-sm leading-6 text-[#e5e0ea]">{step}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section id="discord-sign-in" className="scroll-mt-28 border-b border-white/10 py-12">
              <p className="font-mono text-[11px] tracking-[.16em] text-[#a992e4]">
                02 / DISCORD SIGN-IN
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-.04em]">
                Safe by design
              </h2>
              <p className="mt-5 leading-7 text-[#bdb6c8]">
                Authentication happens through Discord. Orbit never asks for your Discord password.
                Always confirm that the Discord authorization screen shows the account you intend to
                use.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#a58ce4]/20 bg-[#8c6bdc]/8 p-4 text-sm leading-6 text-[#d8d0e4]">
                <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-[#bea8f3]" />
                Access is determined by your Discord server membership and dashboard permission.
                Signing in does not automatically grant administrative access.
              </div>
            </section>

            <section id="server-access" className="scroll-mt-28 border-b border-white/10 py-12">
              <p className="font-mono text-[11px] tracking-[.16em] text-[#a992e4]">
                03 / SERVER ACCESS
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-.04em]">
                Can’t see your server?
              </h2>
              <p className="mt-5 leading-7 text-[#bdb6c8]">
                Make sure you are signed into the correct Discord account and that the account is a
                member of the configured server. Dashboard access may also need approval from the
                server owner or staff.
              </p>
            </section>

            <section id="troubleshooting" className="scroll-mt-28 py-12">
              <p className="font-mono text-[11px] tracking-[.16em] text-[#a992e4]">
                04 / TROUBLESHOOTING
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-.04em]">
                Quick checks
              </h2>
              <div className="mt-6 divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[.025]">
                {[
                  [
                    "Sign-in window did not open",
                    "Allow pop-ups for Orbit, then try Continue with Discord again.",
                  ],
                  [
                    "Wrong Discord account",
                    "Sign out of Discord in your browser, then restart the sign-in flow.",
                  ],
                  [
                    "Access is pending",
                    "A server owner or staff member must review your dashboard access request.",
                  ],
                  [
                    "Dashboard is unavailable",
                    "Wait a moment and retry. If the issue continues, contact support below.",
                  ],
                ].map(([title, body]) => (
                  <div key={title} className="p-5">
                    <h3 className="font-semibold text-[#eeeaf2]">{title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#aaa3b3]">{body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="relative overflow-hidden rounded-2xl border border-[#a78bea]/30 bg-linear-to-br from-[#302447] via-[#211a30] to-[#15121d] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 size-56 rounded-full bg-[#8a65e8]/20 blur-3xl"
              />
              <div className="relative">
                <span className="grid size-12 place-items-center rounded-xl border border-white/15 bg-white/10 text-[#d9ccff]">
                  <Icon name="discord" className="size-6" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold tracking-[-.035em] sm:text-3xl">
                  Still need a hand?
                </h2>
                <p className="mt-3 max-w-xl leading-7 text-[#c4bccf]">
                  Join the Discord server for additional support, updates, and help from the
                  community.
                </p>
                <a
                  href="https://discord.gg/hVZRTsjfUg"
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-6 inline-flex min-h-12 items-center gap-3 rounded-xl border border-[#aa98ff] bg-linear-to-r from-[#765ee8] to-[#8c6ff2] px-5 text-sm font-bold text-white shadow-[0_8px_24px_#765ee83d] transition hover:brightness-110"
                >
                  <Icon name="discord" className="size-5" />
                  Join the support server
                  <Icon
                    name="arrow"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex min-h-[66px] max-w-[1320px] items-center justify-between px-5 text-sm text-[#91899c] sm:px-8 lg:px-12">
          <span>© {new Date().getFullYear()} Orbit</span>
          <span className="font-mono text-[10px] tracking-[.15em]">DOCS / 01</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null);
  const particleRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const pointer = useRef({ x: 0, y: 0, active: false, initialized: false });
  const [active, setActive] = useState<keyof typeof panels>("login");
  const [view, setView] = useState<"login" | "help" | "dashboard">("login");
  const show = (panel: keyof typeof panels) => {
    setActive(panel);
    dialog.current?.showModal();
  };
  useEffect(() => {
    const points = Array.from({ length: 8 }, () => ({ x: 0, y: 0 }));
    let animationFrame = 0;

    const animateParticles = () => {
      if (pointer.current.initialized) {
        points[0].x += (pointer.current.x - points[0].x) * 0.34;
        points[0].y += (pointer.current.y - points[0].y) * 0.34;
        for (let index = 1; index < points.length; index += 1) {
          points[index].x += (points[index - 1].x - points[index].x) * 0.3;
          points[index].y += (points[index - 1].y - points[index].y) * 0.3;
        }
        particleRefs.current.forEach((particle, index) => {
          if (!particle) return;
          particle.style.transform = `translate3d(${points[index].x}px, ${points[index].y}px, 0)`;
          particle.style.opacity = pointer.current.active ? `${0.42 - index * 0.045}` : "0";
        });
      }
      animationFrame = requestAnimationFrame(animateParticles);
    };

    animationFrame = requestAnimationFrame(animateParticles);
    return () => cancelAnimationFrame(animationFrame);
  }, []);
  const followPointer = (event: PointerEvent<HTMLElement>) => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    )
      return;
    const canvas = event.currentTarget;
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    if (!pointer.current.initialized) {
      particleRefs.current.forEach((particle) => {
        if (particle) particle.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    }
    pointer.current = { x, y, active: true, initialized: true };
    canvas.style.setProperty("--pointer-x", `${x}px`);
    canvas.style.setProperty("--pointer-y", `${y}px`);
    canvas.style.setProperty("--orbit-x", `${(x / bounds.width - 0.5) * 28}px`);
    canvas.style.setProperty("--orbit-y", `${(y / bounds.height - 0.5) * 22}px`);
    canvas.style.setProperty("--pointer-opacity", "1");
  };
  const resetPointer = (event: PointerEvent<HTMLElement>) => {
    pointer.current.active = false;
    const { style } = event.currentTarget;
    style.removeProperty("--orbit-x");
    style.removeProperty("--orbit-y");
    style.removeProperty("--pointer-opacity");
  };

  if (view === "help") {
    return (
      <HelpPage
        onBack={() => {
          setView("login");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  if (view === "dashboard") {
    return (
      <DashboardPage
        onHelp={() => {
          setView("help");
          window.scrollTo({ top: 0 });
        }}
        onLogout={() => {
          setView("login");
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <div
      className="orbit-canvas relative isolate flex min-h-svh flex-col overflow-hidden text-white"
      onPointerMove={followPointer}
      onPointerLeave={resetPointer}
    >
      <div
        aria-hidden="true"
        className="orbit-spotlight pointer-events-none absolute inset-0 -z-10"
      />
      <div aria-hidden="true" className="particle-trail pointer-events-none absolute inset-0 z-30">
        {Array.from({ length: 8 }, (_, index) => (
          <span
            key={index}
            ref={(node) => {
              particleRefs.current[index] = node;
            }}
            style={
              {
                "--particle-size": `${Math.max(1.6, 4.2 - index * 0.38)}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <MeteorStream />
      <header className="relative border-b border-white/10">
        <div className="mx-auto flex h-[72px] max-w-[1512px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-[10px] border border-white/15 bg-white/5 text-[#d6c8ff]">
              <Icon name="orbit" className="size-[22px]" />
            </span>
            <span className="font-display text-[23px] leading-none font-bold tracking-[-.04em]">
              orbit<span className="text-[#b8a2ff]">.</span>
            </span>
            <span className="ml-4 hidden border-l border-white/15 pl-5 font-mono text-[11px] tracking-[.15em] text-[#bdb6c9] md:inline">
              DISCORD BOT DASHBOARD
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setView("help");
              window.scrollTo({ top: 0 });
            }}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm font-medium text-[#cec8d8] transition-colors hover:bg-white/10 hover:text-white"
          >
            <Icon name="help" className="size-[17px]" /> Need help?
          </button>
        </div>
      </header>

      <main className="relative mx-auto grid w-full max-w-[1400px] flex-1 items-center px-6 pt-12 pb-6 sm:px-10 lg:min-h-[630px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8 lg:px-16 lg:py-14 xl:gap-14 xl:px-20">
        <section
          aria-labelledby="orbit-title"
          className="relative z-10 motion-safe:animate-[enter_650ms_ease-out_both]"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#b5a0ff]/25 bg-[#a98bff]/10 px-3 py-1.5 font-mono text-[11px] tracking-[.15em] text-[#d7caff] sm:mb-6">
            <span className="size-1.5 rounded-full bg-[#baa4ff] shadow-[0_0_9px_#aa8cff]" /> MISSION
            CONTROL
          </div>
          <h1
            id="orbit-title"
            className="font-display text-[clamp(3rem,6.3vw,6rem)] leading-[.96] font-bold tracking-[-.075em]"
          >
            Your server.
            <br />
            <span className="bg-linear-to-br from-white via-[#e5dff2] to-[#9b8cb5] bg-clip-text text-transparent">
              Your orbit.
            </span>
          </h1>
          <p className="mt-5 max-w-[350px] text-base leading-relaxed text-[#c4bdce] sm:mt-6">
            Keep your Discord community running, with your bot and dashboard in one place.
          </p>
          <div className="mt-8 max-w-[365px] border-t border-white/15 pt-5 sm:mt-9">
            <h2 className="font-mono text-[11px] tracking-[.15em] text-[#c9b8f2]">
              DASHBOARD ACCESS
            </h2>
            <button
              type="button"
              onClick={() => {
                setView("dashboard");
                window.scrollTo({ top: 0 });
              }}
              className="group mt-3 flex min-h-[58px] w-full cursor-pointer items-center gap-3 rounded-[12px] border border-[#aa98ff] bg-linear-to-r from-[#765ee8] via-[#6b52da] to-[#8c6ff2] px-4 text-left text-[15px] font-bold text-white shadow-[0_8px_28px_#765ee84d,inset_0_1px_0_#ffffff40] transition hover:border-[#c7bbff] hover:brightness-110 hover:shadow-[0_10px_34px_#896eff66,inset_0_1px_0_#ffffff50] active:scale-[.985] focus-visible:outline-[#d5c4ff]"
            >
              <Icon name="discord" className="size-5 shrink-0 text-white" /> Continue with Discord{" "}
              <Icon
                name="arrow"
                className="ml-auto size-[19px] shrink-0 text-white transition-transform group-hover:translate-x-0.5"
              />
            </button>
            <p className="mt-4 flex items-center gap-2 text-sm text-[#b9b1c5]">
              <Icon name="shield" className="size-4 shrink-0 text-[#bfaae9]" /> No separate password
              required.
            </p>
          </div>
        </section>

        <div
          aria-hidden="true"
          className="relative mx-auto -mt-2 w-full max-w-[680px] self-center sm:mt-2 lg:mt-0"
        >
          <div className="orbit-visual relative">
            <OrbitalArtwork />
          </div>
          <div className="pointer-events-none absolute inset-x-[5%] inset-y-[10%] hidden sm:block">
            <div className="absolute top-0 left-0 size-5 border-t border-l border-[#847a98]/65" />
            <div className="absolute top-0 right-0 size-5 border-t border-r border-[#847a98]/65" />
            <div className="absolute bottom-0 left-0 size-5 border-b border-l border-[#847a98]/65" />
            <div className="absolute right-0 bottom-0 size-5 border-r border-b border-[#847a98]/65" />
            <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[.16em] text-[#b1a2c8]">
              ORBIT / 01
            </span>
            <span className="absolute right-4 bottom-4 flex items-center gap-2 font-mono text-[10px] tracking-[.16em] text-[#b1a2c8]">
              <span className="size-1.5 rounded-full bg-[#b9a3ff] shadow-[0_0_8px_#a48ceb80]" />{" "}
              ORBITAL VIEW
            </span>
          </div>
        </div>
      </main>
      <footer className="border-t border-white/10">
        <div className="mx-auto flex min-h-[66px] max-w-[1512px] flex-wrap items-center justify-between gap-x-5 px-6 text-sm text-[#bdb5c9] sm:px-10 lg:px-14">
          <span>© {new Date().getFullYear()} Orbit</span>
          <span className="hidden items-center gap-2 font-mono text-[11px] tracking-[.12em] sm:inline-flex">
            <span className="size-1.5 rounded-full bg-[#b9a3ff]" /> DASHBOARD PREVIEW
          </span>
          <div className="flex items-center gap-4">
            {(["privacy", "terms"] as const).map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => show(item)}
                className="min-h-11 cursor-pointer rounded-sm capitalize transition-colors hover:text-white hover:underline"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </footer>

      <dialog
        ref={dialog}
        aria-labelledby="dialog-title"
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[#e5ddef] bg-white p-6 text-[#17161c] shadow-2xl backdrop:bg-[#100b1c]/65 sm:p-8"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-[#eee8ff] text-[#5e42a4]">
            <Icon
              name={active === "login" ? "discord" : active === "help" ? "help" : "shield"}
              className="size-5"
            />
          </span>
          <form method="dialog">
            <button
              autoFocus
              aria-label="Close dialog"
              className="grid size-11 cursor-pointer place-items-center rounded-lg text-[#595361] hover:bg-[#f0edf5]"
            >
              <Icon name="close" className="size-5" />
            </button>
          </form>
        </div>
        <h2 id="dialog-title" className="mt-5 font-display text-2xl font-bold tracking-tight">
          {panels[active].title}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-[#595361]">{panels[active].body}</p>
      </dialog>
    </div>
  );
}
