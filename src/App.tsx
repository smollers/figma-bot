import { useRef, useState } from 'react'

type IconName = 'orbit' | 'discord' | 'arrow' | 'help' | 'shield' | 'close'

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  if (name === 'discord') {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52c-.21.38-.45.87-.62 1.27a18.3 18.3 0 0 0-5.62 0 13 13 0 0 0-.63-1.27 19.9 19.9 0 0 0-4.89 1.53C.58 8.95-.25 13.41.17 17.81a19.8 19.8 0 0 0 6 3.02c.49-.66.93-1.35 1.31-2.08-.72-.27-1.4-.6-2.05-.98l.5-.39c3.95 1.83 8.24 1.83 12.14 0l.5.39c-.65.38-1.33.71-2.05.98.38.73.82 1.42 1.31 2.08a19.8 19.8 0 0 0 6-3.02c.5-5.1-.84-9.52-3.51-13.44ZM8.02 15.1c-1.18 0-2.14-1.09-2.14-2.41 0-1.33.95-2.42 2.14-2.42 1.2 0 2.16 1.1 2.14 2.42 0 1.32-.95 2.41-2.14 2.41Zm7.96 0c-1.18 0-2.14-1.09-2.14-2.41 0-1.33.95-2.42 2.14-2.42 1.2 0 2.16 1.1 2.14 2.42 0 1.32-.94 2.41-2.14 2.41Z" /></svg>
  }
  const paths = {
    orbit: <><circle cx="12" cy="12" r="5.2" /><ellipse cx="12" cy="12" rx="10.1" ry="4.1" transform="rotate(-40 12 12)" /><circle cx="19.2" cy="5.9" r="1.5" fill="currentColor" stroke="none" /></>,
    arrow: <><path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 0 1 5 .2c0 1.8-2.5 2-2.5 3.4M12 16h.01" /></>,
    shield: <><path d="M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Z" /><path d="m9.2 12 1.9 1.9 3.7-4" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const stars = Array.from({ length: 96 }, (_, i) => ({
  x: 24 + ((i * 149 + i * i * 7) % 575),
  y: 24 + ((i * 79 + i * i * 11) % 373),
  r: i % 11 === 0 ? 1.1 : 0.55,
  opacity: 0.15 + (i % 6) * 0.095,
}))
const orbitRings = [156, 179, 203, 225, 250]

function OrbitalArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 624 420" className="mx-auto h-auto w-full max-w-[680px] overflow-visible">
      <defs>
        <radialGradient id="halo">
          <stop stopColor="#8971eb" stopOpacity=".27" /><stop offset=".48" stopColor="#665392" stopOpacity=".17" /><stop offset="1" stopColor="#191722" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="planet" cx="76%" cy="16%" r="87%">
          <stop stopColor="#c6c2d3" /><stop offset=".16" stopColor="#736d83" /><stop offset=".35" stopColor="#35313e" /><stop offset=".64" stopColor="#131217" /><stop offset="1" stopColor="#08080a" />
        </radialGradient>
        <linearGradient id="rim" x1="0" x2="1" y1="1" y2="0" gradientUnits="objectBoundingBox">
          <stop stopColor="#111016" /><stop offset=".52" stopColor="#514961" /><stop offset=".83" stopColor="#ddd6fa" /><stop offset="1" stopColor="#645d78" />
        </linearGradient>
        <linearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor="#464058" stopOpacity=".3" /><stop offset=".32" stopColor="#a197b9" stopOpacity=".68" /><stop offset=".68" stopColor="#766887" stopOpacity=".28" /><stop offset="1" stopColor="#b4a7d0" stopOpacity=".65" />
        </linearGradient>
        <filter id="shine" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" /></filter>
        <filter id="texture" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" stitchTiles="stitch" /></filter>
        <clipPath id="planet-clip"><circle cx="312" cy="210" r="112" /></clipPath>
      </defs>
      <ellipse cx="312" cy="210" rx="286" ry="202" fill="url(#halo)" />
      <g fill="#c9bedc">{stars.map((star, i) => <circle key={i} cx={star.x} cy={star.y} r={star.r} opacity={star.opacity} />)}</g>
      <g stroke="#857a9a" fill="none" opacity=".24">
        <circle cx="312" cy="210" r="147" strokeDasharray="2 6" />
        <circle cx="312" cy="210" r="180" />
        <path d="M49 210h526M312 18v384" strokeDasharray="2 8" />
      </g>
      <g className="motion-safe:animate-[orbital-drift_9s_ease-in-out_infinite]" style={{ transformOrigin: '312px 210px' }}>
        <g transform="rotate(-27 312 210)" fill="none" stroke="url(#ring)">
          {orbitRings.map((radius, i) => <ellipse key={radius} cx="312" cy="210" rx={radius} ry={53 + i * 16} strokeWidth={i === 2 ? 1.1 : .75} />)}
        </g>
        <circle cx="312" cy="210" r="115" fill="none" stroke="#ab8cff" strokeOpacity=".26" strokeWidth="3" filter="url(#shine)" />
        <circle cx="312" cy="210" r="112" fill="url(#planet)" stroke="url(#rim)" strokeWidth="1.25" />
        <g clipPath="url(#planet-clip)" opacity=".2" style={{ mixBlendMode: 'soft-light' }}><path d="M199 97h226v226H199z" filter="url(#texture)" /></g>
        <g transform="rotate(-27 312 210)" fill="none" stroke="url(#ring)">
          {orbitRings.map((radius, i) => <path key={radius} d={`M ${312 - radius} 210 a ${radius} ${53 + i * 16} 0 0 0 ${radius * 2} 0`} strokeWidth={i === 2 ? 1.25 : .8} />)}
        </g>
        <g fill="#b5a0ff">
          <circle cx="139" cy="274" r="9" opacity=".7" filter="url(#shine)" /><circle cx="139" cy="274" r="3.1" />
          <circle cx="489" cy="134" r="8" opacity=".8" filter="url(#shine)" /><circle cx="489" cy="134" r="2.8" />
          <circle cx="409" cy="218" r="2.3" /><circle cx="234" cy="300" r="1.8" />
        </g>
      </g>
      <g fill="#e0d7ff" className="motion-safe:animate-[starlight_5s_ease-in-out_infinite]">
        <path d="M457 69q.8 7.2 8 8-7.2.8-8 8-.8-7.2-8-8 7.2-.8 8-8ZM161 116q.5 4.5 5 5-4.5.5-5 5-.5-4.5-5-5 4.5-.5 5-5ZM478 297q.6 5.4 6 6-5.4.6-6 6-.6-5.4-6-6 5.4-.6 6-6Z" />
      </g>
      <path d="M30 60V46h14m536 0h14v14M30 360v14h14m536 0h14v-14" fill="none" stroke="#787182" opacity=".58" />
    </svg>
  )
}

const panels = {
  login: { title: 'Discord sign-in preview', body: 'This preview isn’t connected to a Discord application yet. No Discord credentials or server data are requested.' },
  help: { title: 'Need help signing in?', body: 'Once Discord sign-in is connected, use the account you use to manage your server. If a server doesn’t appear, check that your Discord account has permission to manage it.' },
  privacy: { title: 'Privacy', body: 'This preview does not connect to Discord, collect credentials, or access your server data.' },
  terms: { title: 'Terms', body: 'Orbit is currently a dashboard preview. It does not connect to or make changes to any Discord server.' },
}

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState<keyof typeof panels>('login')
  const show = (panel: keyof typeof panels) => {
    setActive(panel)
    dialog.current?.showModal()
  }

  return (
    <main className="grid min-h-svh bg-[#f8f8fa] text-[#17161c] lg:grid-cols-[54%_46%]">
      <section aria-labelledby="orbit-title" className="relative isolate flex flex-col overflow-hidden bg-[#0c0b0f] text-white lg:min-h-svh">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_57%_41%,#282332_0%,#17141d_33%,#0b0a0e_75%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(#b2a5cd0c_1px,transparent_1px),linear-gradient(90deg,#b2a5cd0c_1px,transparent_1px)] bg-size-[48px_48px] mask-[linear-gradient(#000,transparent_88%)]" />
        <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-6 sm:px-10 lg:px-12">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-[10px] border border-white/15 bg-white/5 text-[#d6c8ff]"><Icon name="orbit" className="size-[22px]" /></span>
            <span className="font-display text-[23px] leading-none font-bold tracking-[-.04em]">orbit<span className="text-[#b8a2ff]">.</span></span>
          </div>
          <span className="hidden font-mono text-xs tracking-[.14em] text-[#beb8cc] sm:inline">DISCORD BOT DASHBOARD</span>
        </header>
        <div className="flex flex-1 flex-col justify-center px-6 pt-5 pb-9 sm:px-10 lg:px-12 lg:pt-4 lg:pb-10">
          <div className="mx-auto hidden w-full sm:block lg:-mt-5"><OrbitalArtwork /></div>
          <div className="sm:pl-2 lg:pl-4">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#b5a0ff]/25 bg-[#a98bff]/10 px-3 py-1.5 font-mono text-xs tracking-[.13em] text-[#d7caff] sm:mb-5">
              <span className="size-1.5 rounded-full bg-[#baa4ff] shadow-[0_0_9px_#aa8cff]" /> MISSION CONTROL
            </div>
            <h1 id="orbit-title" className="font-display text-[clamp(2.5rem,5.05vw,5rem)] leading-[.99] font-bold tracking-[-.065em]">Your server.<br /><span className="bg-linear-to-r from-[#a29aac] via-[#e0dbea] to-white bg-clip-text text-transparent">Your orbit.</span></h1>
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-[#bcb6c7] lg:mt-6 lg:max-w-[345px] lg:text-base">Configure your bot, manage your servers, and keep your community running from one place.</p>
          </div>
        </div>
        <footer className="hidden h-[66px] shrink-0 items-center justify-between gap-3 border-t border-white/10 px-12 lg:flex">
          <span className="inline-flex items-center gap-2.5 text-sm text-[#c9c3d2]"><span className="size-2 rounded-full bg-[#b9a3ff] shadow-[0_0_8px_#a48ceb80]" /> Dashboard preview</span>
          <span className="font-mono text-xs tracking-[.12em] text-[#b6afc1]">ORBIT / 01</span>
        </footer>
      </section>

      <section aria-labelledby="sign-in-title" className="relative isolate flex min-h-[560px] flex-col bg-[radial-gradient(ellipse_at_53%_43%,#fff_5%,#faf9fc_62%,#f1eff5_100%)] lg:min-h-svh">
        <header className="flex h-[76px] shrink-0 items-center justify-end px-6 sm:px-10 lg:px-12">
          <button type="button" onClick={() => show('help')} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm font-medium text-[#57515f] transition-colors hover:bg-[#ede9f3] hover:text-[#292235]"><Icon name="help" className="size-[17px]" /> Need help?</button>
        </header>
        <div className="flex flex-1 items-center justify-center px-6 pt-2 pb-11 sm:px-12 lg:pb-12">
          <div className="w-full max-w-[405px] motion-safe:animate-[enter_650ms_ease-out_both]">
            <span className="mb-7 grid size-[58px] place-items-center rounded-[17px] border border-[#ded4f8] bg-[#eee8ff] text-[#5e42a4] shadow-[0_3px_8px_#3b235014]"><Icon name="orbit" className="size-8" /></span>
            <p className="mb-3 font-mono text-xs font-medium tracking-[.17em] text-[#63499d]">ORBIT CONTROL PANEL</p>
            <h2 id="sign-in-title" className="font-display text-[clamp(2.65rem,4vw,3.75rem)] leading-[1.05] font-bold tracking-[-.07em]">Welcome back<span className="text-[#7459ba]">.</span></h2>
            <p className="mt-4 max-w-[320px] text-base leading-relaxed text-[#595461]">Sign in with Discord to access your dashboard and manage your bot.</p>
            <button type="button" onClick={() => show('login')} className="group mt-8 flex min-h-[58px] w-full cursor-pointer items-center gap-3 rounded-[12px] border border-[#27232e] bg-linear-to-b from-[#302a38] to-[#16141b] px-4 text-[15px] font-semibold text-white shadow-[0_4px_9px_#231a322b,inset_0_1px_0_#ffffff28] transition hover:brightness-125 active:scale-[.985] focus-visible:outline-[#6750ad]">
              <Icon name="discord" className="size-5 shrink-0 text-[#e8ddff]" /> Continue with Discord <Icon name="arrow" className="ml-auto size-[19px] shrink-0 text-[#dad3e4] transition-transform group-hover:translate-x-0.5" />
            </button>
            <div className="mt-6 flex items-center gap-2.5 border-t border-[#e6e1ec] pt-5 text-sm text-[#595361]"><Icon name="shield" className="size-[17px] shrink-0 text-[#6a51a7]" /><span>No separate password required.</span></div>
          </div>
        </div>
        <footer className="flex min-h-[66px] flex-wrap items-center justify-between gap-x-4 border-t border-[#e4dfeb] px-6 text-sm text-[#595361] sm:px-10 lg:px-12">
          <span>© {new Date().getFullYear()} Orbit</span>
          <div className="flex items-center gap-4">{(['privacy', 'terms'] as const).map((item) => <button type="button" key={item} onClick={() => show(item)} className="min-h-11 cursor-pointer rounded-sm capitalize transition-colors hover:text-[#533997] hover:underline">{item}</button>)}</div>
        </footer>
      </section>

      <dialog ref={dialog} aria-labelledby="dialog-title" className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[#e5ddef] bg-white p-6 text-[#17161c] shadow-2xl backdrop:bg-[#100b1c]/65 sm:p-8" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div className="flex items-center justify-between gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-[#eee8ff] text-[#5e42a4]"><Icon name={active === 'login' ? 'discord' : active === 'help' ? 'help' : 'shield'} className="size-5" /></span>
          <form method="dialog"><button autoFocus aria-label="Close dialog" className="grid size-11 cursor-pointer place-items-center rounded-lg text-[#595361] hover:bg-[#f0edf5]"><Icon name="close" className="size-5" /></button></form>
        </div>
        <h2 id="dialog-title" className="mt-5 font-display text-2xl font-bold tracking-tight">{panels[active].title}</h2>
        <p className="mt-2 text-base leading-relaxed text-[#595361]">{panels[active].body}</p>
      </dialog>
    </main>
  )
}
