import { useState } from "react";

type DashboardIconName =
  | "overview"
  | "activity"
  | "users"
  | "gift"
  | "trophy"
  | "heart"
  | "audit"
  | "shop"
  | "settings"
  | "bot"
  | "server"
  | "clock"
  | "arrow"
  | "help"
  | "logout"
  | "orbit";

function DashboardIcon({ name, className = "" }: { name: DashboardIconName; className?: string }) {
  const paths: Record<DashboardIconName, React.ReactNode> = {
    overview: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    ),
    activity: <path d="M3 12h4l2.5-7 5 14 2.5-7h4" />,
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    gift: (
      <>
        <rect x="3" y="8" width="18" height="13" rx="2" />
        <path d="M12 8v13M2 12h20M7.5 8C5 8 4 6.8 4 5.4 4 4.1 5 3 6.4 3 9 3 12 8 12 8s3-5 5.6-5C19 3 20 4.1 20 5.4 20 6.8 19 8 16.5 8" />
      </>
    ),
    trophy: (
      <>
        <path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z" />
        <path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    audit: (
      <>
        <path d="M9 5h11M9 12h11M9 19h11" />
        <circle cx="4" cy="5" r="1" />
        <circle cx="4" cy="12" r="1" />
        <circle cx="4" cy="19" r="1" />
      </>
    ),
    shop: (
      <>
        <path d="M3 9 5 3h14l2 6M5 13v8h14v-8" />
        <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 21v-6h6v6" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21h-4v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3v-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3h4v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.55 1H21v4h-.09a1.7 1.7 0 0 0-1.51 1Z" />
      </>
    ),
    bot: (
      <>
        <rect x="4" y="7" width="16" height="13" rx="4" />
        <path d="M12 3v4M9 3h6M8 13h.01M16 13h.01M8 17h8" />
      </>
    ),
    server: (
      <>
        <rect x="3" y="4" width="18" height="6" rx="2" />
        <rect x="3" y="14" width="18" height="6" rx="2" />
        <path d="M7 7h.01M7 17h.01M17 7h1M17 17h1" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 0 1 5 .2c0 1.8-2.5 2-2.5 3.4M12 16h.01" />
      </>
    ),
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3M14 4h4a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-4" />
      </>
    ),
    orbit: (
      <>
        <circle cx="12" cy="12" r="5.2" />
        <ellipse cx="12" cy="12" rx="10.1" ry="4.1" transform="rotate(-40 12 12)" />
        <circle cx="19.2" cy="5.9" r="1.5" fill="currentColor" stroke="none" />
      </>
    ),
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

type SectionId =
  | "overview"
  | "activity"
  | "access"
  | "giveaways"
  | "claims"
  | "donations"
  | "audit"
  | "economy"
  | "settings";

type NavItem = {
  id: SectionId;
  label: string;
  icon: DashboardIconName;
  group: "Workspace" | "Community" | "Operations";
  status?: "Planned";
  description: string;
  capability: string;
};

const navItems: NavItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: "overview",
    group: "Workspace",
    description: "Bot health and server snapshot.",
    capability: "Available",
  },
  {
    id: "activity",
    label: "Activity",
    icon: "activity",
    group: "Workspace",
    description: "Administrative and workflow activity.",
    capability: "Limited data",
  },
  {
    id: "access",
    label: "Access & roles",
    icon: "users",
    group: "Community",
    description: "Review access requests and dashboard permissions.",
    capability: "Staff access",
  },
  {
    id: "giveaways",
    label: "Giveaways",
    icon: "gift",
    group: "Community",
    description: "Create, browse, draw, and manage giveaways.",
    capability: "Available",
  },
  {
    id: "claims",
    label: "Winner claims",
    icon: "trophy",
    group: "Community",
    description: "Review your claims and securely submit responses.",
    capability: "Available",
  },
  {
    id: "donations",
    label: "Donations",
    icon: "heart",
    group: "Community",
    description: "Submit and review donation allocation records.",
    capability: "Available",
  },
  {
    id: "audit",
    label: "Audit history",
    icon: "audit",
    group: "Operations",
    description: "Inspect administrative and workflow events.",
    capability: "Staff access",
  },
  {
    id: "economy",
    label: "Economy & shop",
    icon: "shop",
    group: "Operations",
    status: "Planned",
    description: "Balances, inventory, and transaction tools.",
    capability: "Bot commands only",
  },
  {
    id: "settings",
    label: "Server settings",
    icon: "settings",
    group: "Operations",
    status: "Planned",
    description: "Bot, channel, and role configuration.",
    capability: "Not yet available",
  },
];

function StatusPill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "violet" | "amber";
}) {
  const tones = {
    neutral: "border-[#756b80]/30 bg-[#b7a9c9]/8 text-[#bdb3c7]",
    violet: "border-[#a68be0]/30 bg-[#8d6fd0]/10 text-[#c8b6ec]",
    amber: "border-[#8f819e]/30 bg-[#8f819e]/10 text-[#bfb3c9]",
  };
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function Overview() {
  const metrics = [
    {
      label: "Discord bot",
      value: "Unknown",
      icon: "bot" as const,
      note: "Awaiting live connection",
    },
    {
      label: "Configured server",
      value: "Unknown",
      icon: "server" as const,
      note: "Your Discord server",
    },
    { label: "Active giveaways", value: "0", icon: "gift" as const, note: "0 scheduled" },
    {
      label: "Pending access",
      value: "Restricted",
      icon: "users" as const,
      note: "Visible to staff",
    },
  ];

  return (
    <>
      <section aria-labelledby="snapshot-title">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-[#a79ead]">Live capability snapshot</p>
            <h2
              id="snapshot-title"
              className="mt-1 font-display text-xl font-bold tracking-[-.025em] text-[#f1edf5]"
            >
              Server overview
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-[.15em] text-[#897e93]">
            PREVIEW DATA
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {metrics.map((metric) => (
            <article key={metric.label} className="dashboard-panel min-h-[156px] p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-9 place-items-center rounded-lg border border-[#5b4a6d]/50 bg-[#211929] text-[#c4b4d1]">
                  <DashboardIcon name={metric.icon} className="size-[18px]" />
                </span>
                <span className="size-2 rounded-full bg-[#a08eb1] shadow-[0_0_9px_#a080cb66]" />
              </div>
              <p className="mt-5 text-xs text-[#a79ead]">{metric.label}</p>
              <p className="mt-1 font-display text-xl font-bold tracking-[-.03em] text-[#f1edf5] sm:text-2xl">
                {metric.value}
              </p>
              <p className="mt-1 text-[11px] text-[#877d8e]">{metric.note}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
        <section className="dashboard-panel p-5 sm:p-6" aria-labelledby="health-title">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#ebe5ef]">Connection health</p>
              <h2 id="health-title" className="mt-1 text-sm text-[#9b91a2]">
                Current service availability
              </h2>
            </div>
            <StatusPill>Not connected</StatusPill>
          </div>
          <div className="mt-5 divide-y divide-[#493b54]/55 border-y border-[#493b54]/55">
            {[
              ["Dashboard backend", "Unknown"],
              ["Discord bot", "Unknown"],
              ["Configured server", "Unknown"],
            ].map(([label, value]) => (
              <div key={label} className="flex min-h-14 items-center justify-between gap-4">
                <span className="flex items-center gap-3 text-sm text-[#cbc2d0]">
                  <span className="size-1.5 rounded-full bg-[#95889c]" />
                  {label}
                </span>
                <span className="font-mono text-[10px] tracking-[.12em] text-[#938899]">
                  {value.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-[#877d8e]">
            Status will update when the dashboard is connected to the live API.
          </p>
        </section>

        <section className="dashboard-panel p-5 sm:p-6" aria-labelledby="workspace-title">
          <p className="text-xs font-semibold text-[#ebe5ef]">Workspace</p>
          <h2 id="workspace-title" className="mt-1 text-sm text-[#9b91a2]">
            Available modules
          </h2>
          <div className="mt-5 space-y-2">
            {[
              ["Giveaway management", "Available", "gift" as const],
              ["Access review", "Staff", "users" as const],
              ["Winner claims", "Available", "trophy" as const],
            ].map(([label, status, icon]) => (
              <div
                key={label}
                className="flex min-h-14 items-center gap-3 rounded-lg border border-[#493b54]/60 bg-[#0d0a11]/45 px-3"
              >
                <DashboardIcon
                  name={icon as DashboardIconName}
                  className="size-[17px] text-[#b5a5c2]"
                />
                <span className="text-sm text-[#d2cad7]">{label}</span>
                <span className="ml-auto text-[11px] text-[#8e8296]">{status}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function ModulePage({ item }: { item: NavItem }) {
  const isPlanned = item.status === "Planned";
  return (
    <section className="dashboard-panel overflow-hidden">
      <div className="border-b border-[#4a3c55]/60 p-6 sm:p-8">
        <span className="grid size-12 place-items-center rounded-xl border border-[#5a4969] bg-[#211929] text-[#c6b7d1]">
          <DashboardIcon name={item.icon} className="size-6" />
        </span>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <h2 className="font-display text-2xl font-bold tracking-[-.035em] text-[#f1edf5] sm:text-3xl">
            {item.label}
          </h2>
          <StatusPill tone={isPlanned ? "amber" : "violet"}>{item.capability}</StatusPill>
        </div>
        <p className="mt-3 max-w-xl leading-7 text-[#aaa0b0]">{item.description}</p>
      </div>
      <div className="grid min-h-[300px] place-items-center p-8 text-center">
        <div className="max-w-sm">
          <DashboardIcon
            name={isPlanned ? "clock" : item.icon}
            className="mx-auto size-8 text-[#8b8092]"
          />
          <h3 className="mt-4 font-display text-lg font-bold text-[#e7e0eb]">
            {isPlanned ? "Planned module" : "Ready for live data"}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#918697]">
            {isPlanned
              ? "This capability is not exposed by the dashboard API yet. The navigation is reserved for a future release."
              : "This section is prepared for the authenticated API. Connect the backend to load real server data here."}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function DashboardPage({
  onLogout,
  onHelp,
}: {
  onLogout: () => void;
  onHelp: () => void;
}) {
  const [activeId, setActiveId] = useState<SectionId>("overview");
  const activeItem = navItems.find((item) => item.id === activeId) ?? navItems[0];
  const groups = ["Workspace", "Community", "Operations"] as const;

  return (
    <div className="dashboard-shell min-h-svh text-[#f1edf5]">
      <div aria-hidden="true" className="dashboard-orbit-ambient">
        <span />
        <span />
        <span />
        <i />
      </div>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0a0ee8] backdrop-blur-xl lg:pl-[248px]">
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <span className="grid size-9 place-items-center rounded-[10px] border border-white/15 bg-white/5 text-[#d6c8ff]">
              <DashboardIcon name="orbit" className="size-[21px]" />
            </span>
            <span className="font-display text-xl font-bold tracking-[-.04em]">
              orbit<span className="text-[#a78ce9]">.</span>
            </span>
            <span className="ml-2 hidden border-l border-white/12 pl-4 text-xs text-[#9f96a9] sm:inline">
              Dashboard
            </span>
          </div>
          <div className="hidden items-center gap-2 text-sm lg:flex">
            <span className="text-[#756c7e]">Your Discord server</span>
            <span className="text-[#4e4655]">/</span>
            <DashboardIcon name={activeItem.icon} className="size-4 text-[#a894d4]" />
            <span className="font-semibold text-[#e9e3ed]">{activeItem.label}</span>
          </div>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={onHelp}
              className="grid size-11 cursor-pointer place-items-center rounded-lg text-[#aaa1b4] transition hover:bg-white/8 hover:text-white"
              aria-label="Open documentation"
            >
              <DashboardIcon name="help" className="size-[18px]" />
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm text-[#aaa1b4] transition hover:bg-white/8 hover:text-white"
            >
              <DashboardIcon name="logout" className="size-[18px]" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 border-b border-white/8 bg-[#100e15]/65 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex min-h-[74px] max-w-[1600px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#51445f] bg-[#1b1624] text-[#c0b4cc]">
            <DashboardIcon name="server" className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#f0ebf4]">Your Discord server</p>
            <p className="mt-0.5 flex items-center gap-2 text-xs text-[#988fa1]">
              <span className="size-1.5 rounded-full bg-[#9a8da5]" />
              Placeholder server · status unknown
            </p>
          </div>
          <StatusPill tone="violet">Preview</StatusPill>
          <span className="ml-auto hidden font-mono text-[10px] tracking-[.14em] text-[#82778d] sm:inline">
            ONE SERVER CONFIGURED
          </span>
        </div>
      </div>

      <nav
        aria-label="Dashboard modules"
        className="relative z-10 border-b border-white/8 bg-[#0e0c13]/75 px-4 py-3 backdrop-blur-lg lg:hidden"
      >
        <div className="flex gap-2 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm transition ${
                activeId === item.id
                  ? "border-[#9b7ddd]/40 bg-[#8f70d1]/15 text-[#e4dafb]"
                  : "border-white/10 bg-white/[.025] text-[#aaa0b1]"
              }`}
            >
              <DashboardIcon name={item.icon} className="size-[17px]" />
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="relative z-10 mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:max-w-none lg:px-8 lg:py-8 lg:pl-[280px]">
        <aside className="liquid-sidebar fixed inset-y-0 left-0 z-[60] hidden w-[248px] flex-col lg:flex">
          <div className="flex h-[68px] shrink-0 items-center gap-3 border-b border-white/8 px-5">
            <span className="grid size-9 place-items-center rounded-[10px] border border-white/15 bg-white/5 text-[#d6c8ff]">
              <DashboardIcon name="orbit" className="size-[21px]" />
            </span>
            <span className="font-display text-xl font-bold tracking-[-.04em]">
              orbit<span className="text-[#a78ce9]">.</span>
            </span>
          </div>
          <div className="border-b border-white/8 p-3">
            <div className="flex items-center gap-3 rounded-xl bg-white/[.035] p-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#51445f] bg-[#1b1624]/80 text-[#c0b4cc]">
                <DashboardIcon name="server" className="size-[17px]" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#eee8f2]">Your Discord server</p>
                <p className="mt-1 flex items-center gap-1.5 text-[10px] text-[#8e8495]">
                  <span className="size-1.5 rounded-full bg-[#95899f]" />
                  Status unknown
                </p>
              </div>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
            {groups.map((group) => (
              <div key={group} className="mb-5 last:mb-1">
                <p className="mb-2 px-3 font-mono text-[9px] tracking-[.17em] text-[#84798e]">
                  {group.toUpperCase()}
                </p>
                <div className="space-y-1">
                  {navItems
                    .filter((item) => item.group === group)
                    .map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setActiveId(item.id)}
                        className={`group flex min-h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-[13px] transition ${
                          activeId === item.id
                            ? "bg-white/[.09] text-[#f2edf6] shadow-[inset_0_0_0_1px_#ffffff0d]"
                            : "text-[#9c92a5] hover:bg-white/[.045] hover:text-[#eee8f2]"
                        }`}
                      >
                        <DashboardIcon
                          name={item.icon}
                          className={`size-[17px] shrink-0 ${activeId === item.id ? "text-[#cdbaf7]" : "text-[#84798e] group-hover:text-[#b9aec2]"}`}
                        />
                        <span className="truncate">{item.label}</span>
                        {item.status && (
                          <span className="ml-auto rounded-full border border-[#8c7c9c]/30 px-1.5 py-0.5 text-[8px] font-bold text-[#b3a4c0]">
                            SOON
                          </span>
                        )}
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-white/8 p-3">
            <button
              type="button"
              onClick={onHelp}
              className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-sm text-[#9c92a5] transition hover:bg-white/5 hover:text-white"
            >
              <DashboardIcon name="help" className="size-[17px]" />
              Documentation
            </button>
          </div>
        </aside>

        <main className="mx-auto min-w-0 max-w-[1320px]">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-xs text-[#887d90]">
                Your Discord server <span>/</span>{" "}
                <span className="text-[#b9aec2]">{activeItem.label}</span>
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-[-.045em] text-[#f1edf5] sm:text-4xl">
                {activeItem.label}
              </h1>
              <p className="mt-2 text-sm text-[#9f95a6]">{activeItem.description}</p>
            </div>
            <span className="flex items-center gap-2 text-xs text-[#908597]">
              <span className="size-1.5 rounded-full bg-[#9689a0]" />
              Last checked: not connected
            </span>
          </div>
          {activeId === "overview" ? <Overview /> : <ModulePage item={activeItem} />}
        </main>
      </div>
    </div>
  );
}
