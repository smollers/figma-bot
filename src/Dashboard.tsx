import { useEffect, useRef, useState, type PointerEvent } from "react";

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
  | "message"
  | "voice"
  | "reaction"
  | "search"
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
    message: (
      <>
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
        <path d="M8 9h8M8 13h5" />
      </>
    ),
    voice: (
      <>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
      </>
    ),
    reaction: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 10h.01M16 10h.01M8 14s1.5 2 4 2 4-2 4-2" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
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
  | "messages"
  | "access"
  | "giveaways"
  | "claims"
  | "donations"
  | "audit"
  | "economy"
  | "settings"
  | "permissions";

type DashboardRole = "owner" | "staff" | "giveaway_manager" | "viewer" | "member";

type DashboardAccess = {
  role: DashboardRole;
  allowedSections: SectionId[];
};

type NavItem = {
  id: SectionId;
  label: string;
  icon: DashboardIconName;
  group: "Workspace" | "Community" | "Operations";
  status?: "Planned";
  description: string;
  capability: string;
  ownerOnly?: boolean;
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
    id: "messages",
    label: "Messages",
    icon: "message",
    group: "Workspace",
    description: "Build embeds and configure automated responses.",
    capability: "Preview",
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
    id: "permissions",
    label: "Role visibility",
    icon: "settings",
    group: "Operations",
    description: "Choose which dashboard sections each server role can access.",
    capability: "Owner only",
    ownerOnly: true,
  },
  {
    id: "economy",
    label: "Economy & shop",
    icon: "shop",
    group: "Operations",
    description: "Balances, inventory, and transaction tools.",
    capability: "Available",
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

const sparkPaths = [
  "M0 48 C12 18 25 22 35 48 S58 69 72 48 S92 30 104 52 S124 67 135 48 S151 62 163 53 S180 43 192 56 S209 44 221 57 S240 50 260 60",
  "M0 56 C12 12 22 38 34 55 S58 65 75 58 S94 43 109 62 S128 54 145 64 S160 18 175 24 S185 66 202 38 S222 28 233 38 S248 20 260 32",
  "M0 51 C14 49 18 24 32 41 S49 61 64 50 S83 56 96 39 S112 69 126 56 S146 42 159 54 S178 48 194 61 S210 45 225 62 S245 52 260 56",
  "M0 43 C13 12 27 20 39 53 S61 31 76 34 S93 68 106 50 S122 42 136 63 S151 35 165 58 S186 47 199 62 S219 34 231 56 S248 51 260 60",
];

function Sparkline({ path, id }: { path: string; id: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 76"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-[72px] w-full overflow-visible"
    >
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#b49af2" stopOpacity=".2" />
          <stop offset="1" stopColor="#b49af2" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L260 76 L0 76 Z`} fill={`url(#spark-${id})`} />
      <path
        d={path}
        fill="none"
        stroke="#c8b8ed"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function ServerPulseChart() {
  return (
    <div className="relative mt-3 h-[260px] w-full overflow-hidden sm:h-[300px]">
      <div className="absolute inset-0 flex flex-col justify-between py-2">
        {["10k", "7.5k", "5k", "2.5k", "0"].map((label) => (
          <div key={label} className="flex items-center gap-3">
            <span className="w-8 font-mono text-[9px] text-[#6f6577]">{label}</span>
            <span className="h-px flex-1 bg-white/[.055]" />
          </div>
        ))}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 900 270"
        preserveAspectRatio="none"
        className="absolute inset-y-1 left-11 h-[calc(100%-8px)] w-[calc(100%-44px)]"
      >
        <defs>
          <linearGradient id="pulse-fill" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#9c7ee5" stopOpacity=".25" />
            <stop offset=".75" stopColor="#9c7ee5" stopOpacity=".025" />
            <stop offset="1" stopColor="#9c7ee5" stopOpacity="0" />
          </linearGradient>
          <filter id="pulse-glow" x="-20%" y="-30%" width="140%" height="160%">
            <feGaussianBlur stdDeviation="2.3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M0 42 C28 22 46 24 65 62 S112 126 150 137 S197 85 235 99 S273 153 302 128 S339 61 372 78 S412 183 446 170 S475 94 508 116 S538 171 574 157 S617 124 654 151 S690 193 727 162 S763 111 800 139 S839 174 900 154 L900 270 L0 270 Z"
          fill="url(#pulse-fill)"
        />
        <path
          d="M0 42 C28 22 46 24 65 62 S112 126 150 137 S197 85 235 99 S273 153 302 128 S339 61 372 78 S412 183 446 170 S475 94 508 116 S538 171 574 157 S617 124 654 151 S690 193 727 162 S763 111 800 139 S839 174 900 154"
          fill="none"
          stroke="#d6c8f5"
          strokeWidth="1.8"
          vectorEffect="non-scaling-stroke"
          filter="url(#pulse-glow)"
        />
      </svg>
      <div className="absolute right-0 bottom-0 left-11 flex justify-between font-mono text-[9px] text-[#675e6e]">
        <span>01</span>
        <span>07</span>
        <span>14</span>
        <span>21</span>
        <span>30</span>
      </div>
    </div>
  );
}

type ActivityMetric = {
  key: "messages" | "voice" | "members" | "reactions";
  label: string;
  value: string;
  change: string | null;
  icon: DashboardIconName;
};

type ChannelMetric = {
  id: string;
  name: string;
  value: number;
  share: number;
  change: number;
};

const activityMetrics: ActivityMetric[] = [
  { key: "messages", label: "Messages", value: "—", change: null, icon: "message" },
  { key: "voice", label: "Voice time", value: "—", change: null, icon: "voice" },
  { key: "members", label: "New members", value: "—", change: null, icon: "users" },
  { key: "reactions", label: "Reactions", value: "—", change: null, icon: "reaction" },
];

function ChannelRanking({
  title,
  description,
  metricLabel,
  icon,
  channels,
}: {
  title: string;
  description: string;
  metricLabel: string;
  icon: DashboardIconName;
  channels: ChannelMetric[];
}) {
  return (
    <section aria-label={title}>
      <div className="mb-3 flex items-center gap-2">
        <DashboardIcon name={icon} className="size-4 text-[#a892d3]" />
        <div>
          <h2 className="text-sm font-semibold text-[#eee8f2]">{title}</h2>
          <p className="mt-0.5 text-[11px] text-[#766c7e]">{description}</p>
        </div>
      </div>
      <div className="dashboard-panel overflow-hidden">
        <div className="grid grid-cols-[minmax(0,1fr)_70px_52px_62px] gap-2 border-b border-white/[.065] px-4 py-3 text-[10px] text-[#7d7385]">
          <span>Channel</span>
          <span className="text-right">{metricLabel}</span>
          <span className="text-right">Share</span>
          <span className="text-right">Change</span>
        </div>
        {channels.length > 0 ? (
          <div className="divide-y divide-white/[.055]">
            {channels.map((channel) => (
              <div
                key={channel.id}
                className="grid min-h-12 grid-cols-[minmax(0,1fr)_70px_52px_62px] items-center gap-2 px-4 text-xs"
              >
                <span className="truncate font-medium text-[#cfc6d5]"># {channel.name}</span>
                <span className="text-right text-[#eee8f2]">{channel.value.toLocaleString()}</span>
                <span className="text-right text-[#95899e]">{channel.share}%</span>
                <span
                  className={`text-right ${channel.change >= 0 ? "text-[#75d7aa]" : "text-[#e98999]"}`}
                >
                  {channel.change >= 0 ? "+" : ""}
                  {channel.change}%
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid min-h-[156px] place-items-center p-6 text-center">
            <div>
              <DashboardIcon name={icon} className="mx-auto size-6 text-[#706677]" />
              <p className="mt-3 text-sm font-medium text-[#aaa0b1]">Awaiting channel data</p>
              <p className="mt-1 text-xs text-[#6f6577]">
                Rankings will populate from the backend.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Overview({ onOpenGiveaways, isStaff }: { onOpenGiveaways: () => void; isStaff: boolean }) {
  const [period, setPeriod] = useState<"7d" | "30d" | "90d">("30d");
  const topMessageChannels: ChannelMetric[] = [];
  const topReactionChannels: ChannelMetric[] = [];

  return (
    <>
      <section className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-2xl font-bold tracking-[-.04em] text-[#f2edf6] sm:text-3xl">
              Mission overview
            </h2>
            <span className="text-2xl text-[#9a7cdf]">.</span>
          </div>
          <p className="mt-2 text-sm text-[#948a9d]">
            A visual preview of your server operations over the selected period.
          </p>
        </div>
        <div className="flex rounded-xl border border-white/10 bg-black/20 p-1">
          {(["7d", "30d", "90d"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setPeriod(option)}
              className={`min-h-9 cursor-pointer rounded-lg px-3 text-xs font-semibold transition ${
                period === option
                  ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_#ffffff12]"
                  : "text-[#756c7e] hover:text-[#bbb1c2]"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </section>

      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[9px] tracking-[.16em] text-[#81768b]">
          SAMPLE ANALYTICS
        </span>
        <span className="text-[11px] text-[#6f6577]">Connect the API for live values</span>
      </div>
      <section
        className="grid grid-cols-2 gap-3 xl:grid-cols-4"
        aria-label="Server activity metrics"
      >
        {activityMetrics.map((metric, index) => (
          <article
            key={metric.label}
            className="dashboard-panel relative min-h-[172px] overflow-hidden p-4"
          >
            <div className="relative z-10 flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg border border-white/8 bg-white/[.04] text-[#a99ab6]">
                <DashboardIcon name={metric.icon} className="size-4" />
              </span>
              <span className="text-xs text-[#aaa0b1]">{metric.label}</span>
              {metric.change ? (
                <span
                  className={`ml-auto rounded-full px-2 py-1 text-[10px] font-semibold ${
                    metric.change.startsWith("+")
                      ? "bg-[#6fd4a5]/10 text-[#75d7aa]"
                      : "bg-[#e3778b]/10 text-[#e98999]"
                  }`}
                >
                  {metric.change}
                </span>
              ) : (
                <span className="ml-auto rounded-full bg-white/[.045] px-2 py-1 text-[9px] font-semibold text-[#82778b]">
                  API
                </span>
              )}
            </div>
            <p className="relative z-10 mt-5 font-display text-3xl font-bold tracking-[-.045em] text-[#f3eef6]">
              {metric.value}
            </p>
            <Sparkline path={sparkPaths[index]} id={`${index}`} />
          </article>
        ))}
      </section>

      <section className="dashboard-panel mt-4 overflow-hidden" aria-labelledby="pulse-title">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[.065] px-5 py-4">
          <div>
            <h2 id="pulse-title" className="text-sm font-semibold text-[#eee8f2]">
              Server activity
            </h2>
            <p className="mt-1 text-xs text-[#81778a]">Activity trends over {period}</p>
          </div>
          <div className="flex rounded-lg border border-white/8 bg-black/20 p-1 text-[11px]">
            <span className="rounded-md bg-white/10 px-3 py-2 font-semibold text-[#eee8f2]">
              Messages
            </span>
            <span className="px-3 py-2 text-[#756b7e]">Voice</span>
            <span className="px-3 py-2 text-[#756b7e]">Reactions</span>
          </div>
        </div>
        <div className="px-4 pb-3 sm:px-5">
          <ServerPulseChart />
        </div>
      </section>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <ChannelRanking
          title="Top message channels"
          description={`Highest message volume over ${period}`}
          metricLabel="Messages"
          icon="message"
          channels={topMessageChannels}
        />
        <ChannelRanking
          title="Top reaction channels"
          description={`Highest reaction volume over ${period}`}
          metricLabel="Reactions"
          icon="reaction"
          channels={topReactionChannels}
        />
      </div>

      {isStaff && (
        <div className="mt-4 grid gap-4 xl:grid-cols-[.9fr_1.1fr]">
          <section className="dashboard-panel p-5 sm:p-6" aria-labelledby="health-title">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="health-title" className="text-sm font-semibold text-[#eee8f2]">
                  Connection health
                </h2>
                <p className="mt-1 text-xs text-[#81778a]">Current service availability</p>
              </div>
              <StatusPill>Not connected</StatusPill>
            </div>
            <div className="mt-5 divide-y divide-white/[.065] border-y border-white/[.065]">
              {[
                ["Dashboard backend", "Unknown"],
                ["Discord bot", "Unknown"],
                ["Configured server", "Unknown"],
              ].map(([label, value]) => (
                <div key={label} className="flex min-h-14 items-center justify-between gap-4">
                  <span className="flex items-center gap-3 text-sm text-[#c8c0ce]">
                    <span className="size-1.5 rounded-full bg-[#95889c]" />
                    {label}
                  </span>
                  <span className="font-mono text-[9px] tracking-[.12em] text-[#8b8092]">
                    {value.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-[#7e7486]">
              Live health will appear when the dashboard API is connected.
            </p>
          </section>

          <section className="dashboard-panel overflow-hidden" aria-labelledby="giveaways-title">
            <div className="flex items-center justify-between gap-4 border-b border-white/[.065] p-5">
              <div>
                <h2 id="giveaways-title" className="text-sm font-semibold text-[#eee8f2]">
                  Giveaway management
                </h2>
                <p className="mt-1 text-xs text-[#81778a]">Current giveaway workspace</p>
              </div>
              <button
                type="button"
                onClick={onOpenGiveaways}
                className="group inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#9d82db]/25 bg-[#8f70d1]/10 px-3 text-xs font-semibold text-[#c8b5ed] transition hover:bg-[#8f70d1]/18"
              >
                Manage
                <DashboardIcon
                  name="arrow"
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </button>
            </div>
            <div className="grid grid-cols-3 divide-x divide-white/[.065] border-b border-white/[.065]">
              {[
                ["Active", "0"],
                ["Scheduled", "0"],
                ["Participants", "0"],
              ].map(([label, value]) => (
                <div key={label} className="p-4">
                  <p className="text-[10px] text-[#807687]">{label}</p>
                  <p className="mt-1 font-display text-xl font-bold text-[#eee8f2]">{value}</p>
                </div>
              ))}
            </div>
            <div className="grid min-h-[150px] place-items-center p-6 text-center">
              <div>
                <DashboardIcon name="gift" className="mx-auto size-6 text-[#776b81]" />
                <p className="mt-3 text-sm font-medium text-[#b7adbd]">No live giveaways</p>
                <p className="mt-1 text-xs text-[#746a7b]">
                  Giveaways will appear here once connected.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

type AutoResponse = {
  id: number;
  trigger: string;
  response: string;
  enabled: boolean;
};

function MessagesPage() {
  const [tab, setTab] = useState<"responses" | "builder">("builder");
  const [responses, setResponses] = useState<AutoResponse[]>([
    {
      id: 1,
      trigger: "!rules",
      response: "Please review the server rules in #rules before participating.",
      enabled: true,
    },
    {
      id: 2,
      trigger: "how do I enter",
      response: "Open the active giveaway and use its entry button to participate.",
      enabled: true,
    },
  ]);
  const [embed, setEmbed] = useState({
    author: "Orbit",
    title: "Welcome to your server",
    description:
      "Hey @member, glad you made it. Read the rules, choose your roles, and enjoy the community.",
    footer: "You are member #1,204",
    button: "View rules",
    color: "#8b6de0",
  });
  const fieldClass =
    "mt-2 min-h-11 w-full rounded-lg border border-white/10 bg-black/20 px-3 text-sm text-[#ece6f0] outline-none transition placeholder:text-[#625a69] focus:border-[#987dd1]/55 focus:ring-2 focus:ring-[#8b6de0]/10";

  const updateEmbed = (key: keyof typeof embed, value: string) => {
    setEmbed((current) => ({ ...current, [key]: value }));
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/8 pb-5">
        <div className="flex rounded-xl border border-white/8 bg-black/20 p-1">
          <button
            type="button"
            onClick={() => setTab("responses")}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-3 text-xs font-semibold transition ${
              tab === "responses" ? "bg-white/10 text-white" : "text-[#81778a] hover:text-[#c7bdcc]"
            }`}
          >
            <DashboardIcon name="reaction" className="size-4" />
            Auto responses
          </button>
          <button
            type="button"
            onClick={() => setTab("builder")}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg px-3 text-xs font-semibold transition ${
              tab === "builder" ? "bg-white/10 text-white" : "text-[#81778a] hover:text-[#c7bdcc]"
            }`}
          >
            <DashboardIcon name="message" className="size-4" />
            Embed builder
          </button>
        </div>
        <StatusPill tone="violet">Preview mode</StatusPill>
      </div>

      {tab === "responses" ? (
        <section aria-labelledby="auto-responses-title">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="auto-responses-title"
                className="font-display text-2xl font-bold tracking-[-.035em] text-[#f1edf5]"
              >
                Auto responses
              </h2>
              <p className="mt-2 text-sm text-[#958b9e]">
                Match a phrase or command and let Orbit reply automatically.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setResponses((current) => [
                  ...current,
                  {
                    id: Date.now(),
                    trigger: "new trigger",
                    response: "Write an automatic response here.",
                    enabled: false,
                  },
                ])
              }
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#a186df]/35 bg-[#8b6bd8]/12 px-4 text-sm font-semibold text-[#cbb9ef] transition hover:bg-[#8b6bd8]/20"
            >
              <span className="text-lg leading-none">+</span>
              New response
            </button>
          </div>

          <div className="space-y-3">
            {responses.map((response) => (
              <article key={response.id} className="dashboard-panel p-4 sm:p-5">
                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/8 bg-white/[.035] text-[#ad9abb]">
                    <DashboardIcon name="reaction" className="size-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <code className="rounded-md border border-[#9378cc]/25 bg-[#8164bd]/10 px-2 py-1 text-xs text-[#c7b3ec]">
                        {response.trigger}
                      </code>
                      <span className="text-[10px] text-[#726879]">CONTAINS PHRASE</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#b9afbf]">{response.response}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`${response.enabled ? "Disable" : "Enable"} ${response.trigger} response`}
                    aria-pressed={response.enabled}
                    onClick={() =>
                      setResponses((current) =>
                        current.map((item) =>
                          item.id === response.id ? { ...item, enabled: !item.enabled } : item,
                        ),
                      )
                    }
                    className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full border transition ${
                      response.enabled
                        ? "border-[#a990e5]/45 bg-[#896bd0]/60"
                        : "border-white/10 bg-white/[.05]"
                    }`}
                  >
                    <span
                      className={`absolute top-1 size-[18px] rounded-full bg-white shadow transition-all ${
                        response.enabled ? "left-[25px]" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#706677]">
            Changes are temporary until the messages API is connected.
          </p>
        </section>
      ) : (
        <section aria-labelledby="embed-builder-title">
          <div className="mb-5">
            <h2
              id="embed-builder-title"
              className="font-display text-2xl font-bold tracking-[-.035em] text-[#f1edf5]"
            >
              Embed builder
            </h2>
            <p className="mt-2 text-sm text-[#958b9e]">
              Compose a Discord embed and see the final message as you type.
            </p>
          </div>

          <div className="grid gap-5 xl:grid-cols-[minmax(300px,.78fr)_minmax(480px,1.22fr)]">
            <div className="dashboard-panel p-5">
              <div className="flex items-center justify-between border-b border-white/[.065] pb-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#eee8f2]">Message content</h3>
                  <p className="mt-1 text-[11px] text-[#776d7f]">All fields update the preview.</p>
                </div>
                <span className="font-mono text-[9px] tracking-[.12em] text-[#756a7e]">DRAFT</span>
              </div>
              <div className="mt-5 space-y-4">
                <label className="block text-xs font-medium text-[#aaa0b1]">
                  Author
                  <input
                    value={embed.author}
                    onChange={(event) => updateEmbed("author", event.target.value)}
                    className={fieldClass}
                    placeholder="Orbit"
                  />
                </label>
                <label className="block text-xs font-medium text-[#aaa0b1]">
                  Title
                  <input
                    value={embed.title}
                    onChange={(event) => updateEmbed("title", event.target.value)}
                    className={fieldClass}
                    placeholder="Embed title"
                  />
                </label>
                <label className="block text-xs font-medium text-[#aaa0b1]">
                  Description
                  <textarea
                    value={embed.description}
                    onChange={(event) => updateEmbed("description", event.target.value)}
                    className={`${fieldClass} min-h-28 resize-y py-3`}
                    placeholder="Write your message"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-medium text-[#aaa0b1]">
                    Footer
                    <input
                      value={embed.footer}
                      onChange={(event) => updateEmbed("footer", event.target.value)}
                      className={fieldClass}
                      placeholder="Footer text"
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#aaa0b1]">
                    Button label
                    <input
                      value={embed.button}
                      onChange={(event) => updateEmbed("button", event.target.value)}
                      className={fieldClass}
                      placeholder="View rules"
                    />
                  </label>
                </div>
                <label className="flex items-center justify-between gap-4 rounded-lg border border-white/8 bg-black/15 p-3 text-xs font-medium text-[#aaa0b1]">
                  Accent color
                  <span className="flex items-center gap-2 font-mono text-[10px] text-[#857a8e]">
                    {embed.color.toUpperCase()}
                    <input
                      type="color"
                      value={embed.color}
                      onChange={(event) => updateEmbed("color", event.target.value)}
                      className="size-8 cursor-pointer rounded-md border-0 bg-transparent p-0"
                    />
                  </span>
                </label>
              </div>
            </div>

            <div className="dashboard-panel overflow-hidden">
              <div className="flex min-h-12 items-center gap-2 border-b border-white/[.065] bg-black/20 px-4">
                <span className="text-lg text-[#6f6577]">#</span>
                <span className="text-sm font-semibold text-[#d8d0dd]">welcome</span>
                <span className="ml-auto flex items-center gap-2 text-[10px] text-[#716777]">
                  <span className="size-1.5 rounded-full bg-[#9a7cde]" />
                  LIVE PREVIEW
                </span>
              </div>
              <div className="discord-preview min-h-[470px] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#9b7ce1] to-[#4f3b75] text-white shadow-[0_0_24px_#896bd04d]">
                    <DashboardIcon name="orbit" className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-[#f0edf2]">
                        {embed.author || "Orbit"}
                      </span>
                      <span className="rounded bg-[#5865f2] px-1.5 py-0.5 text-[9px] font-bold text-white">
                        APP
                      </span>
                      <span className="text-[10px] text-[#85808a]">Today at 8:42 PM</span>
                    </div>
                    <div
                      className="mt-2 max-w-[560px] rounded-r-md border border-[#34323a] bg-[#17171a] p-4"
                      style={{ borderLeftWidth: 4, borderLeftColor: embed.color }}
                    >
                      <h3 className="text-base font-bold text-[#f2f0f4]">
                        {embed.title || "Embed title"}
                      </h3>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#d6d2da]">
                        {embed.description || "Your message will appear here."}
                      </p>
                      {embed.footer && (
                        <p className="mt-4 border-t border-[#34323a] pt-3 text-[11px] text-[#aaa5ae]">
                          {embed.footer}
                        </p>
                      )}
                      {embed.button && (
                        <button
                          type="button"
                          className="mt-3 min-h-9 cursor-default rounded-md border border-[#39383e] bg-[#26262a] px-3 text-xs font-semibold text-[#e2dee6]"
                        >
                          {embed.button} ↗
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

type ConfigurableRole = Exclude<DashboardRole, "owner">;

const roleLabels: Record<ConfigurableRole, string> = {
  staff: "Staff",
  giveaway_manager: "Giveaway manager",
  viewer: "Viewer",
  member: "Member",
};

function RoleVisibilityPage() {
  const configurableSections = navItems.filter((item) => !item.ownerOnly);
  const [selectedRole, setSelectedRole] = useState<ConfigurableRole>("staff");
  const [saved, setSaved] = useState(true);
  const [visibility, setVisibility] = useState<Record<ConfigurableRole, SectionId[]>>({
    staff: configurableSections.map((item) => item.id),
    giveaway_manager: ["overview", "giveaways", "claims", "donations"],
    viewer: ["overview", "claims", "donations"],
    member: ["overview", "giveaways", "claims", "donations"],
  });

  const toggleSection = (section: SectionId) => {
    setVisibility((current) => {
      const roleSections = current[selectedRole];
      const nextSections = roleSections.includes(section)
        ? roleSections.filter((item) => item !== section)
        : [...roleSections, section];
      return { ...current, [selectedRole]: nextSections };
    });
    setSaved(false);
  };

  return (
    <section aria-labelledby="role-visibility-title">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-lg border border-[#9e83dc]/25 bg-[#8c6bd0]/10 text-[#c9b7ee]">
              <DashboardIcon name="settings" className="size-[18px]" />
            </span>
            <StatusPill tone="violet">Owner only</StatusPill>
          </div>
          <h2
            id="role-visibility-title"
            className="mt-4 font-display text-2xl font-bold tracking-[-.04em] text-[#f2edf6] sm:text-3xl"
          >
            Role visibility
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#978d9f]">
            Control which dashboard sections each role can see. Backend permissions remain
            authoritative for every action.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSaved(true)}
          disabled={saved}
          className="inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-[#a187df]/35 bg-[#8b6bd8]/14 px-4 text-sm font-semibold text-[#cebbf1] transition hover:bg-[#8b6bd8]/22 disabled:cursor-default disabled:border-white/8 disabled:bg-white/[.035] disabled:text-[#746a7b]"
        >
          {saved ? "Changes saved" : "Save visibility"}
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="dashboard-panel self-start overflow-hidden">
          <div className="border-b border-white/[.065] px-4 py-3">
            <p className="font-mono text-[9px] tracking-[.16em] text-[#756a7e]">BACKEND ROLES</p>
          </div>
          <div className="p-2">
            {(Object.keys(roleLabels) as ConfigurableRole[]).map((role) => (
              <button
                type="button"
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm transition ${
                  selectedRole === role
                    ? "bg-white/[.08] text-[#f0eaf4]"
                    : "text-[#968b9e] hover:bg-white/[.035] hover:text-[#d8d0dd]"
                }`}
              >
                <span
                  className={`grid size-7 place-items-center rounded-md border ${
                    selectedRole === role
                      ? "border-[#9c82d4]/30 bg-[#8c6bd0]/12 text-[#c9b7ee]"
                      : "border-white/8 bg-white/[.025] text-[#786e80]"
                  }`}
                >
                  <DashboardIcon name="users" className="size-3.5" />
                </span>
                <span>{roleLabels[role]}</span>
                <span className="ml-auto text-[10px] text-[#706677]">
                  {visibility[role].length}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <div className="dashboard-panel overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[.065] px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-[#eee8f2]">
                {roleLabels[selectedRole]} sections
              </h3>
              <p className="mt-1 text-xs text-[#7d7385]">
                Checked sections will appear in this role&apos;s navigation.
              </p>
            </div>
            <span className="text-xs text-[#897e91]">
              {visibility[selectedRole].length} of {configurableSections.length} visible
            </span>
          </div>
          <div className="grid gap-px bg-white/[.055] sm:grid-cols-2">
            {configurableSections.map((section) => {
              const checked = visibility[selectedRole].includes(section.id);
              return (
                <label
                  key={section.id}
                  className="flex min-h-[92px] cursor-pointer items-start gap-3 bg-[#120f17] p-4 transition hover:bg-[#17131d]"
                >
                  <span
                    className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border transition ${
                      checked
                        ? "border-[#a68be0]/35 bg-[#8d6fd0]/12 text-[#cbb9ef]"
                        : "border-white/8 bg-white/[.025] text-[#716777]"
                    }`}
                  >
                    <DashboardIcon name={section.icon} className="size-[17px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-sm font-semibold text-[#d8d0dd]">
                      {section.label}
                      {section.status && (
                        <span className="rounded-full border border-white/8 px-1.5 py-0.5 text-[8px] text-[#776c7f]">
                          PLANNED
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-[#786e80]">
                      {section.description}
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleSection(section.id)}
                    className="mt-1 size-4 shrink-0 cursor-pointer accent-[#9577d8]"
                    aria-label={`Show ${section.label} for ${roleLabels[selectedRole]}`}
                  />
                </label>
              );
            })}
          </div>
          <div className="border-t border-white/[.065] px-5 py-4">
            <p className="flex items-start gap-2 text-xs leading-5 text-[#776d7f]">
              <DashboardIcon name="users" className="mt-0.5 size-4 shrink-0 text-[#9f8bc5]" />
              Visibility does not grant API permission. The backend must validate the signed-in role
              on every protected request.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function EconomyChart({
  id,
  path,
  color,
  labels,
  values,
  valueLabel = "Value",
}: {
  id: string;
  path: string;
  color: string;
  labels: string[];
  values?: string[];
  valueLabel?: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const activeIndex = hoveredIndex ?? 0;
  const activeLeft = labels.length > 1 ? (activeIndex / (labels.length - 1)) * 100 : 50;
  const displayValues =
    values ?? labels.map((_, index) => (840 + index * 317 + ((index * 173) % 520)).toLocaleString());

  return (
    <div className="mt-5">
      <div
        className="group/chart relative h-44 touch-pan-y overflow-hidden rounded-xl border border-white/[.055] bg-black/15"
        onPointerMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          const progress = Math.max(0, Math.min(0.999, (event.clientX - bounds.left) / bounds.width));
          setHoveredIndex(Math.min(labels.length - 1, Math.floor(progress * labels.length)));
        }}
        onPointerLeave={() => setHoveredIndex(null)}
      >
        <div className="absolute inset-0 flex flex-col justify-between py-4">
          {[0, 1, 2, 3].map((line) => (
            <span key={line} className="h-px w-full bg-white/[.045]" />
          ))}
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 600 180"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor={color} stopOpacity=".28" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
            <filter id={`${id}-glow`} x="-20%" y="-30%" width="140%" height="160%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d={`${path} L600 180 L0 180 Z`} fill={`url(#${id}-fill)`} />
          <path
            d={path}
            fill="none"
            stroke={color}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            filter={`url(#${id}-glow)`}
          />
        </svg>
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 w-px bg-white/25 transition-[left,opacity] duration-200 ${
            hoveredIndex === null ? "opacity-0" : "opacity-100"
          }`}
          style={{ left: `${activeLeft}%` }}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#16121b] transition-[left,opacity,transform] duration-200 ${
            hoveredIndex === null ? "scale-50 opacity-0" : "scale-100 opacity-100"
          }`}
          style={{ left: `${activeLeft}%`, backgroundColor: color, boxShadow: `0 0 16px ${color}` }}
        />
        <div
          className={`pointer-events-none absolute top-3 z-10 min-w-[138px] rounded-xl border border-white/10 bg-[#111014]/90 p-3 shadow-2xl backdrop-blur-xl transition-[left,opacity,transform] duration-200 ${
            hoveredIndex === null ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
          }`}
          style={{
            left: `${Math.max(18, Math.min(82, activeLeft))}%`,
            transform: "translateX(-50%)",
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[9px] text-[#8d8394]">{labels[activeIndex]}</span>
            <span className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
          </div>
          <p className="mt-1 text-xs font-semibold text-white">
            {valueLabel}: {displayValues[activeIndex]}
          </p>
          <p className="mt-1 text-[9px] text-[#756b7e]">
            Jun {String(14 + activeIndex).padStart(2, "0")} ·{" "}
            {String(9 + ((activeIndex * 2) % 12)).padStart(2, "0")}:00 UTC
          </p>
        </div>
      </div>
      <div className="mt-2 flex justify-between font-mono text-[9px] text-[#6f6577]">
        {labels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

function EconomyPage({ isStaff }: { isStaff: boolean }) {
  const [range, setRange] = useState<"weekly" | "monthly" | "custom">("weekly");
  const [memberSearch, setMemberSearch] = useState("");
  const [selectedMember, setSelectedMember] = useState(false);
  const [memberBalance, setMemberBalance] = useState(12480);
  const [balanceMode, setBalanceMode] = useState<"add" | "deduct" | "replace">("add");
  const [balanceAdjustment, setBalanceAdjustment] = useState("");
  const [balanceReason, setBalanceReason] = useState("");
  const [showBalanceGraph, setShowBalanceGraph] = useState(true);
  const [newInventoryItem, setNewInventoryItem] = useState("");
  const [inventory, setInventory] = useState([
    { name: "Nebula profile frame", quantity: 1 },
    { name: "Double XP boost", quantity: 2 },
    { name: "Golden raffle ticket", quantity: 4 },
  ]);

  const chartLabels =
    range === "weekly"
      ? ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
      : range === "monthly"
        ? ["01", "07", "14", "21", "28", "30"]
        : ["START", "25%", "50%", "75%", "END"];
  const placeholderMatches =
    memberSearch.trim() === "" ||
    "@placeholder_username".includes(memberSearch.trim().toLowerCase()) ||
    "123456789012345678".includes(memberSearch.trim());
  const updateInventoryQuantity = (name: string, change: number) => {
    setInventory((current) =>
      current
        .map((item) =>
          item.name === name ? { ...item, quantity: Math.max(0, item.quantity + change) } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };
  const addInventoryItem = () => {
    const itemName = newInventoryItem.trim();
    if (!itemName) return;
    setInventory((current) => {
      const existing = current.find((item) => item.name.toLowerCase() === itemName.toLowerCase());
      return existing
        ? current.map((item) =>
            item === existing ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...current, { name: itemName, quantity: 1 }];
    });
    setNewInventoryItem("");
  };
  const applyBalanceAdjustment = () => {
    const amount = Number(balanceAdjustment);
    if (!Number.isFinite(amount) || amount < 0 || (amount === 0 && balanceMode !== "replace")) return;
    setMemberBalance((current) =>
      balanceMode === "replace"
        ? amount
        : balanceMode === "deduct"
          ? Math.max(0, current - amount)
          : current + amount,
    );
    setBalanceAdjustment("");
    setBalanceReason("");
  };

  return (
    <div className="space-y-6">
      <section aria-labelledby="wallet-title">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] tracking-[.16em] text-[#84E855]">PERSONAL ECONOMY</p>
            <h2
              id="wallet-title"
              className="mt-2 font-display text-2xl font-bold tracking-[-.04em] text-[#f2edf6] sm:text-3xl"
            >
              Wallet
            </h2>
            <p className="mt-2 text-sm text-[#948a9d]">
              Your balance, earnings, and recent wallet activity.
            </p>
          </div>
          <StatusPill>Synced with bot</StatusPill>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.15fr_.85fr]">
          <article className="dashboard-panel overflow-hidden p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#81778a]">Available balance</p>
                <p className="mt-2 font-display text-4xl font-bold tracking-[-.05em] text-white">
                  12,480 <span className="text-lg text-[#84E855]">credits</span>
                </p>
              </div>
              <span className="grid size-11 place-items-center rounded-xl border border-[#84E855]/20 bg-[#84E855]/10 text-[#84E855]">
                <DashboardIcon name="shop" className="size-5" />
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                ["Earned this week", "+1,840"],
                ["Spent this week", "620"],
                ["Wallet rank", "#18"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-white/[.065] bg-white/[.025] p-3">
                  <p className="text-[10px] text-[#7e7486]">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-[#e9e3ed]">{value}</p>
                </div>
              ))}
            </div>
            <EconomyChart
              id="wallet-earned"
              color="#84E855"
              path="M0 145 C45 142 60 112 105 122 S170 82 220 96 S280 68 325 82 S390 50 435 67 S505 32 600 42"
              labels={["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]}
              values={["120", "280", "460", "710", "980", "1,420", "1,840"]}
              valueLabel="Earned"
            />
          </article>

          <article className="dashboard-panel overflow-hidden">
            <div className="border-b border-white/[.065] px-5 py-4">
              <h3 className="text-sm font-semibold text-[#eee8f2]">Recent activity</h3>
              <p className="mt-1 text-xs text-[#81778a]">Latest wallet movements</p>
            </div>
            <div className="divide-y divide-white/[.055]">
              {[
                ["Daily activity reward", "Today, 09:42", "+250", true],
                ["Shop purchase", "Yesterday, 18:10", "−120", false],
                ["Giveaway participation", "Jun 18, 14:25", "+500", true],
                ["Role upgrade", "Jun 16, 20:03", "−300", false],
              ].map(([label, date, amount, positive]) => (
                <div key={label as string} className="flex min-h-[68px] items-center gap-3 px-5">
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-lg ${
                      positive ? "bg-[#84E855]/10 text-[#84E855]" : "bg-[#b08be8]/10 text-[#bca3e9]"
                    }`}
                  >
                    <DashboardIcon name={positive ? "arrow" : "shop"} className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-[#d8d0dd]">{label}</p>
                    <p className="mt-1 text-[10px] text-[#706677]">{date}</p>
                  </div>
                  <span
                    className={`text-xs font-semibold ${positive ? "text-[#84E855]" : "text-[#c8bdd0]"}`}
                  >
                    {amount}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {isStaff && (
        <section aria-labelledby="economy-title" className="pt-3">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <p className="font-mono text-[9px] tracking-[.16em] text-[#b9a0ef]">
                  STAFF ANALYTICS
                </p>
                <StatusPill tone="violet">Staff only</StatusPill>
              </div>
              <h2
                id="economy-title"
                className="mt-2 font-display text-2xl font-bold tracking-[-.04em] text-[#f2edf6] sm:text-3xl"
              >
                Economy
              </h2>
              <p className="mt-2 text-sm text-[#948a9d]">
                Monitor circulation, spending, and member balances.
              </p>
            </div>
            <div className="flex flex-wrap rounded-xl border border-white/10 bg-black/20 p-1">
              {(["weekly", "monthly", "custom"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRange(option)}
                  className={`min-h-9 cursor-pointer rounded-lg px-3 text-xs font-semibold capitalize transition ${
                    range === option
                      ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_#ffffff12]"
                      : "text-[#756c7e] hover:text-[#bbb1c2]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {range === "custom" && (
            <div className="dashboard-panel mb-4 flex flex-wrap items-end gap-3 p-4">
              <label className="text-[10px] text-[#81778a]">
                FROM
                <input
                  type="date"
                  className="mt-1 block min-h-10 rounded-lg border border-white/10 bg-black/20 px-3 text-xs text-[#cfc6d5]"
                />
              </label>
              <label className="text-[10px] text-[#81778a]">
                TO
                <input
                  type="date"
                  className="mt-1 block min-h-10 rounded-lg border border-white/10 bg-black/20 px-3 text-xs text-[#cfc6d5]"
                />
              </label>
              <button
                type="button"
                className="min-h-10 rounded-lg bg-[#84E855] px-4 text-xs font-bold text-[#10200a]"
              >
                Apply range
              </button>
            </div>
          )}

          <div className="grid gap-4 xl:grid-cols-2">
            <article className="dashboard-panel p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#81778a]">Money in circulation</p>
                  <p className="mt-2 font-display text-2xl font-bold text-[#f3eef6]">
                    2.48M credits
                  </p>
                </div>
                <span className="rounded-full bg-[#84E855]/10 px-2.5 py-1 text-[10px] font-semibold text-[#84E855]">
                  +4.8%
                </span>
              </div>
              <EconomyChart
                id="circulation"
                color="#84E855"
                path="M0 132 C50 123 76 140 118 116 S190 98 230 104 S298 65 342 77 S410 48 460 58 S530 38 600 30"
                labels={chartLabels}
                valueLabel="Supply"
              />
            </article>

            <article className="dashboard-panel p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#81778a]">Credits spent</p>
                  <p className="mt-2 font-display text-2xl font-bold text-[#f3eef6]">
                    384.2K credits
                  </p>
                </div>
                <span className="rounded-full bg-[#b08be8]/10 px-2.5 py-1 text-[10px] font-semibold text-[#c5acef]">
                  15.5% of supply
                </span>
              </div>
              <EconomyChart
                id="spending"
                color="#b08be8"
                path="M0 118 C42 92 75 128 115 100 S180 72 220 105 S290 124 330 86 S405 52 448 78 S520 110 600 55"
                labels={chartLabels}
                valueLabel="Spent"
              />
            </article>
          </div>

          <article className="dashboard-panel mt-4 overflow-hidden">
            <div className="border-b border-white/[.065] p-5 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#eee8f2]">Member wallet lookup</h3>
                  <p className="mt-1 text-xs text-[#81778a]">
                    Search member records provided by the authenticated backend.
                  </p>
                </div>
                <span className="flex items-center gap-2 text-[10px] text-[#756b7e]">
                  <span className="size-1.5 rounded-full bg-[#95889c]" />
                  API connection required
                </span>
              </div>
              <label className="mt-4 flex min-h-12 items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 transition focus-within:border-[#84E855]/30">
                <DashboardIcon name="search" className="size-[18px] shrink-0 text-[#81778a]" />
                <input
                  value={memberSearch}
                  onChange={(event) => setMemberSearch(event.target.value)}
                  placeholder="Search by member name or Discord ID"
                  className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#6f6577]"
                />
                <span className="hidden rounded-md border border-white/[.07] px-2 py-1 font-mono text-[9px] text-[#706677] sm:inline">
                  BACKEND
                </span>
              </label>
            </div>
            <div className="p-3 sm:p-4">
              {placeholderMatches ? (
                <button
                  type="button"
                  onClick={() => setSelectedMember(true)}
                  className={`flex min-h-[76px] w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition ${
                    selectedMember
                      ? "border-[#84E855]/25 bg-[#84E855]/[.06]"
                      : "border-white/[.065] bg-white/[.025] hover:border-white/15 hover:bg-white/[.045]"
                  }`}
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-[#b99deb]/25 bg-linear-to-br from-[#8969ca] to-[#30243f] text-sm font-bold text-white shadow-[0_0_20px_#8f70d133]">
                    PU
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-sm font-semibold text-[#eee8f2]">
                        @placeholder_username
                      </span>
                      <span className="font-mono text-[10px] text-[#81778a]">
                        123456789012345678
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-[#756b7e]">
                      Placeholder member · click to inspect economy profile
                    </span>
                  </span>
                  <DashboardIcon
                    name="arrow"
                    className="size-4 shrink-0 text-[#81778a]"
                  />
                </button>
              ) : (
                <div className="grid min-h-[120px] place-items-center text-center">
                  <div>
                    <DashboardIcon name="search" className="mx-auto size-6 text-[#776c7f]" />
                    <p className="mt-3 text-sm font-medium text-[#b7adbd]">No sample member found</p>
                    <p className="mt-1 text-xs text-[#746a7b]">
                      Live results will appear when the member endpoint is connected.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </article>

          {selectedMember && (
            <div className="mt-4 space-y-4 motion-safe:animate-[enter_180ms_ease-out_both]">
              <article className="dashboard-panel overflow-hidden">
                <div className="flex flex-wrap items-center gap-4 border-b border-white/[.065] p-5 sm:p-6">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full border border-[#b99deb]/25 bg-linear-to-br from-[#8969ca] to-[#30243f] text-base font-bold text-white shadow-[0_0_24px_#8f70d140]">
                    PU
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-[#f2edf6]">
                        @placeholder_username
                      </h3>
                      <StatusPill tone="violet">Sample member</StatusPill>
                    </div>
                    <p className="mt-1 font-mono text-[10px] text-[#81778a]">
                      USER ID · 123456789012345678
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedMember(false)}
                    className="min-h-9 cursor-pointer rounded-lg border border-white/10 px-3 text-xs text-[#a99eaf] transition hover:bg-white/[.05] hover:text-white"
                  >
                    Close profile
                  </button>
                </div>

                <div className="grid gap-px bg-white/[.055] sm:grid-cols-3">
                  {[
                    ["Lifetime earned", "48,920 credits"],
                    ["Messages sent", "18,462"],
                    ["Wallet rank", "#18"],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-[#120f17] p-5">
                      <p className="text-[10px] text-[#81778a]">{label}</p>
                      <p className="mt-2 font-display text-xl font-bold text-[#f3eef6]">{value}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="dashboard-panel overflow-hidden">
                <div className="grid lg:grid-cols-[.8fr_1.2fr]">
                  <div className="border-b border-white/[.065] p-5 sm:p-6 lg:border-r lg:border-b-0">
                    <div>
                      <p className="font-mono text-[9px] tracking-[.16em] text-[#84E855]">
                        MEMBER BALANCE
                      </p>
                      <div className="mt-3 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs text-[#81778a]">Current available balance</p>
                          <p className="mt-2 font-display text-3xl font-bold tracking-[-.045em] text-white sm:text-4xl">
                            {memberBalance.toLocaleString()}
                            <span className="ml-2 text-base text-[#84E855]">credits</span>
                          </p>
                        </div>
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#84E855]/20 bg-[#84E855]/10 text-[#84E855]">
                          <DashboardIcon name="shop" className="size-[18px]" />
                        </span>
                      </div>
                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-white/[.065] bg-white/[.025] p-3">
                          <p className="text-[10px] text-[#81778a]">30-day change</p>
                          <p className="mt-1 text-sm font-semibold text-[#84E855]">+12.4%</p>
                        </div>
                        <div className="rounded-xl border border-white/[.065] bg-white/[.025] p-3">
                          <p className="text-[10px] text-[#81778a]">Last updated</p>
                          <p className="mt-1 text-sm font-semibold text-[#d8d0dd]">Just now</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div>
                      <h3 className="text-sm font-semibold text-[#eee8f2]">Edit balance</h3>
                      <p className="mt-1 text-xs leading-5 text-[#81778a]">
                        Choose how this adjustment should affect the member&apos;s wallet.
                      </p>
                    </div>
                    <div className="mt-4 grid grid-cols-3 rounded-xl border border-white/10 bg-black/20 p-1">
                      {(["add", "deduct", "replace"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setBalanceMode(mode)}
                          className={`min-h-10 cursor-pointer rounded-lg px-2 text-xs font-semibold capitalize transition ${
                            balanceMode === mode
                              ? mode === "deduct"
                                ? "bg-[#b08be8]/15 text-[#d5c2f3] shadow-[inset_0_0_0_1px_#b08be833]"
                                : "bg-[#84E855]/12 text-[#a8f087] shadow-[inset_0_0_0_1px_#84E85533]"
                              : "text-[#81778a] hover:text-[#cfc6d5]"
                          }`}
                        >
                          {mode} balance
                        </button>
                      ))}
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                      <label className="text-[10px] text-[#81778a]">
                        AMOUNT
                        <div className="mt-2 flex min-h-11 items-center rounded-lg border border-white/10 bg-black/20 px-3 focus-within:border-[#84E855]/30">
                          <input
                            type="number"
                            min="0"
                            value={balanceAdjustment}
                            onChange={(event) => setBalanceAdjustment(event.target.value)}
                            placeholder="0"
                            className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#625968]"
                          />
                          <span className="text-[10px] text-[#706677]">CREDITS</span>
                        </div>
                      </label>
                      <label className="text-[10px] text-[#81778a]">
                        REASON · OPTIONAL
                        <input
                          value={balanceReason}
                          onChange={(event) => setBalanceReason(event.target.value)}
                          placeholder="Administrative note"
                          className="mt-2 min-h-11 w-full rounded-lg border border-white/10 bg-black/20 px-3 text-sm text-white outline-none placeholder:text-[#625968] focus:border-[#84E855]/30"
                        />
                      </label>
                    </div>
                    {balanceMode !== "replace" && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="mr-1 text-[10px] text-[#706677]">QUICK AMOUNT</span>
                        {[100, 500, 1000, 5000].map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => setBalanceAdjustment(String(amount))}
                            className="min-h-8 cursor-pointer rounded-lg border border-white/[.075] bg-white/[.025] px-2.5 text-[10px] text-[#a99eaf] transition hover:bg-white/[.06] hover:text-white"
                          >
                            {amount.toLocaleString()}
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[.065] pt-4">
                      <p className="text-xs text-[#81778a]">
                        New balance:{" "}
                        <span className="font-semibold text-[#d8d0dd]">
                          {(
                            balanceMode === "replace"
                              ? Math.max(0, Number(balanceAdjustment) || 0)
                              : balanceMode === "deduct"
                                ? Math.max(0, memberBalance - (Number(balanceAdjustment) || 0))
                                : memberBalance + (Number(balanceAdjustment) || 0)
                          ).toLocaleString()}{" "}
                          credits
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={applyBalanceAdjustment}
                        className="min-h-10 cursor-pointer rounded-lg bg-[#84E855] px-4 text-xs font-bold text-[#10200a] transition hover:brightness-110"
                      >
                        {balanceMode === "add"
                          ? "Add credits"
                          : balanceMode === "deduct"
                            ? "Deduct credits"
                            : "Replace balance"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/[.065]">
                  <button
                    type="button"
                    onClick={() => setShowBalanceGraph((visible) => !visible)}
                    aria-expanded={showBalanceGraph}
                    className="flex min-h-12 w-full cursor-pointer items-center gap-3 px-5 text-left transition hover:bg-white/[.025] sm:px-6"
                  >
                    <span className="text-xs font-semibold text-[#d8d0dd]">Balance history</span>
                    <span className="text-[10px] text-[#756b7e]">Last 30 days</span>
                    <span className="ml-auto text-[10px] font-semibold text-[#84E855]">
                      {showBalanceGraph ? "Hide graph" : "Show graph"}
                    </span>
                    <DashboardIcon
                      name="arrow"
                      className={`size-3.5 text-[#81778a] transition-transform duration-300 ${
                        showBalanceGraph ? "-rotate-90" : "rotate-90"
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                      showBalanceGraph
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/[.055] px-5 pb-5 sm:px-6 sm:pb-6">
                        <EconomyChart
                          id="member-balance"
                          color="#84E855"
                          path="M0 138 C42 132 65 116 105 122 S168 84 215 98 S278 72 322 88 S390 48 438 62 S520 31 600 40"
                          labels={["01", "07", "14", "21", "28", "30"]}
                          values={["9,840", "10,120", "10,760", "11,340", "11,920", "12,480"]}
                          valueLabel="Balance"
                        />
                        <div className="mt-5 overflow-hidden rounded-xl border border-white/[.065] bg-black/10">
                          <div className="border-b border-white/[.065] px-4 py-3">
                            <h3 className="text-xs font-semibold text-[#eee8f2]">
                              Balance transaction history
                            </h3>
                            <p className="mt-1 text-[10px] text-[#81778a]">
                              Transactions included in this balance period
                            </p>
                          </div>
                          <div className="divide-y divide-white/[.055]">
                            {[
                              ["Daily activity reward", "Jun 20, 2025 · 09:42", "+250", true],
                              ["Nebula profile frame", "Jun 19, 2025 · 18:10", "−1,200", false],
                              ["Giveaway participation", "Jun 18, 2025 · 14:25", "+500", true],
                              ["Double XP boost", "Jun 16, 2025 · 20:03", "−300", false],
                              ["Weekly message reward", "Jun 15, 2025 · 08:00", "+1,000", true],
                            ].map(([label, date, amount, positive]) => (
                              <div
                                key={label as string}
                                className="flex min-h-[58px] items-center gap-3 px-4"
                              >
                                <span
                                  className={`size-2 rounded-full ${
                                    positive ? "bg-[#84E855]" : "bg-[#b08be8]"
                                  }`}
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-xs font-medium text-[#d8d0dd]">
                                    {label}
                                  </p>
                                  <p className="mt-1 text-[10px] text-[#706677]">{date}</p>
                                </div>
                                <span
                                  className={`text-xs font-semibold ${
                                    positive ? "text-[#84E855]" : "text-[#c8bdd0]"
                                  }`}
                                >
                                  {amount}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              <div className="grid gap-4 xl:grid-cols-2">
                <article className="dashboard-panel p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-[#eee8f2]">Messages sent</h3>
                      <p className="mt-1 text-xs text-[#81778a]">Daily activity this week</p>
                    </div>
                    <span className="text-xs font-semibold text-[#c5acef]">1,284 total</span>
                  </div>
                  <EconomyChart
                    id="member-messages"
                    color="#b08be8"
                    path="M0 125 C48 116 68 58 112 82 S180 132 226 94 S292 42 338 72 S405 124 456 86 S524 45 600 66"
                    labels={["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]}
                    values={["124", "188", "146", "221", "174", "206", "225"]}
                    valueLabel="Messages"
                  />
                </article>

                <article className="dashboard-panel p-5 sm:p-6">
                  <h3 className="text-sm font-semibold text-[#eee8f2]">Most active channels</h3>
                  <p className="mt-1 text-xs text-[#81778a]">Share of member messages</p>
                  <div className="mt-5 space-y-4">
                    {[
                      ["# general", 42],
                      ["# giveaways", 27],
                      ["# off-topic", 18],
                      ["# support", 13],
                    ].map(([channel, share]) => (
                      <div key={channel as string}>
                        <div className="mb-2 flex justify-between text-xs">
                          <span className="text-[#cfc6d5]">{channel}</span>
                          <span className="text-[#81778a]">{share}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/[.06]">
                          <div
                            className="h-full rounded-full bg-linear-to-r from-[#84E855] to-[#b08be8]"
                            style={{ width: `${share}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              </div>

              <article className="dashboard-panel overflow-hidden">
                  <div className="border-b border-white/[.065] px-5 py-4">
                    <h3 className="text-sm font-semibold text-[#eee8f2]">Inventory</h3>
                    <p className="mt-1 text-xs text-[#81778a]">
                      Shop items owned by this member.
                    </p>
                  </div>
                  <div className="divide-y divide-white/[.055]">
                    {inventory.map((item) => (
                      <div key={item.name} className="flex min-h-[62px] items-center gap-3 px-5">
                        <span className="grid size-8 place-items-center rounded-lg bg-[#b08be8]/10 text-[#c5acef]">
                          <DashboardIcon name="gift" className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1 truncate text-xs font-medium text-[#d8d0dd]">
                          {item.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateInventoryQuantity(item.name, -1)}
                          className="grid size-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-[#a99eaf] hover:bg-white/[.05] hover:text-white"
                          aria-label={`Remove one ${item.name}`}
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-xs font-semibold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateInventoryQuantity(item.name, 1)}
                          className="grid size-8 cursor-pointer place-items-center rounded-lg border border-white/10 text-[#a99eaf] hover:bg-white/[.05] hover:text-white"
                          aria-label={`Add one ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col gap-2 border-t border-white/[.065] p-4 sm:flex-row">
                    <input
                      value={newInventoryItem}
                      onChange={(event) => setNewInventoryItem(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") addInventoryItem();
                      }}
                      placeholder="Custom inventory item"
                      className="min-h-11 min-w-0 flex-1 rounded-lg border border-white/10 bg-black/20 px-3 text-sm text-white outline-none placeholder:text-[#625968] focus:border-[#b08be8]/30"
                    />
                    <button
                      type="button"
                      onClick={addInventoryItem}
                      className="min-h-11 cursor-pointer rounded-lg border border-[#b08be8]/25 bg-[#b08be8]/10 px-4 text-xs font-semibold text-[#d0bcf2] transition hover:bg-[#b08be8]/15"
                    >
                      Add custom item
                    </button>
                  </div>
              </article>
            </div>
          )}
        </section>
      )}
    </div>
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

function DesktopSidebar({
  visibleItems,
  activeId,
  onSelect,
  onHelp,
  role,
  collapsed,
  onToggleCollapse,
}: {
  visibleItems: NavItem[];
  activeId: SectionId;
  onSelect: (id: SectionId) => void;
  onHelp: () => void;
  role: DashboardRole;
  collapsed: boolean;
  onToggleCollapse: () => void;
}) {
  const [communityOpen, setCommunityOpen] = useState(true);
  const [nested, setNested] = useState(false);
  const [search, setSearch] = useState("");
  const [tooltip, setTooltip] = useState<{ label: string; top: number } | null>(null);
  const [previewTop, setPreviewTop] = useState<number | null>(null);
  const previewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (previewTimer.current) clearTimeout(previewTimer.current);
    },
    [],
  );
  const communityIds: SectionId[] = ["access", "giveaways", "claims", "donations"];
  const communityItems = visibleItems.filter((item) => communityIds.includes(item.id));
  const itemById = (id: SectionId) => visibleItems.find((item) => item.id === id);
  const searchableItems = visibleItems.filter((item) =>
    item.label.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const showTooltip = (label: string, top: number) => {
    if (collapsed) setTooltip({ label, top });
  };
  const selectItem = (id: SectionId) => {
    onSelect(id);
    setSearch("");
  };

  const navRow = (item: NavItem | undefined, preview = false) => {
    if (!item) return null;
    const active = activeId === item.id;
    return (
      <button
        type="button"
        key={item.id}
        onClick={() => selectItem(item.id)}
        onMouseEnter={(event) => {
          const top = event.currentTarget.getBoundingClientRect().top;
          showTooltip(item.label, top);
          if (preview && !collapsed) {
            if (previewTimer.current) clearTimeout(previewTimer.current);
            setPreviewTop(top);
          }
        }}
        onMouseLeave={() => {
          setTooltip(null);
          if (preview) {
            previewTimer.current = setTimeout(() => setPreviewTop(null), 120);
          }
        }}
        className={`glass-nav-row group relative flex min-h-11 w-full cursor-pointer items-center rounded-xl transition ${
          collapsed ? "justify-center px-0" : "gap-3 px-3"
        } ${
          active
            ? "bg-white/[.085] text-white shadow-[inset_0_1px_0_#ffffff12]"
            : "text-[#a1a1aa] hover:bg-white/[.045] hover:text-white"
        }`}
      >
        <DashboardIcon
          name={item.icon}
          className={`size-[18px] shrink-0 transition ${
            active
              ? "text-[#84E855] drop-shadow-[0_0_7px_#84E85580]"
              : "text-[#8e8e96] group-hover:text-[#c9c9ce]"
          }`}
        />
        {!collapsed && (
          <>
            <span className="min-w-0 flex-1 truncate text-left text-[13px] font-medium">
              {item.label}
            </span>
            {item.status && (
              <span className="rounded-full border border-white/10 px-1.5 py-0.5 text-[8px] text-[#85858c]">
                SOON
              </span>
            )}
          </>
        )}
      </button>
    );
  };

  return (
    <>
      <aside
        className="liquid-sidebar fixed top-4 bottom-4 left-4 z-[60] hidden flex-col overflow-visible font-[Inter,sans-serif] transition-[width] duration-300 ease-out lg:flex"
        style={{ width: collapsed ? 68 : 280 }}
      >
        <div
          className={`flex h-[68px] shrink-0 items-center border-b border-white/[.07] ${
            collapsed ? "justify-center px-2" : "gap-3 px-4"
          }`}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-[#84E855]/25 bg-[#84E855]/10 text-[#84E855] shadow-[0_0_20px_#84E85514]">
            <DashboardIcon name="orbit" className="size-[21px]" />
          </span>
          {!collapsed && (
            <>
              <span className="min-w-0 flex-1 truncate text-[16px] font-bold tracking-[-.03em] text-white">
                Orbit
              </span>
              <button
                type="button"
                onClick={onToggleCollapse}
                className="grid size-9 cursor-pointer place-items-center rounded-lg text-[#8f8f97] transition hover:bg-white/[.06] hover:text-white"
                aria-label="Collapse sidebar"
              >
                <DashboardIcon name="arrow" className="size-4 rotate-180" />
              </button>
            </>
          )}
          {collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="absolute inset-0 cursor-pointer"
              aria-label="Expand sidebar"
            />
          )}
        </div>

        {!collapsed && (
          <div className="relative px-3 pt-3">
            <label className="flex min-h-10 items-center gap-2 rounded-full border border-white/[.07] bg-black/25 px-3 text-[#85858d] transition focus-within:border-white/15 focus-within:text-[#bdbdc3]">
              <DashboardIcon name="search" className="size-4 shrink-0" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-xs text-white outline-none placeholder:text-[#77777f]"
                placeholder="Search"
              />
              <span className="rounded-md border border-white/[.07] bg-white/[.035] px-1.5 py-1 font-mono text-[8px] text-[#77777f]">
                ⌘ F
              </span>
            </label>
            {search && (
              <div className="absolute top-[58px] right-3 left-3 z-20 rounded-xl border border-white/10 bg-[#151515]/95 p-1.5 shadow-2xl backdrop-blur-2xl">
                {searchableItems.length > 0 ? (
                  searchableItems.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => selectItem(item.id)}
                      className="flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-xs text-[#b9b9bf] hover:bg-white/[.06] hover:text-white"
                    >
                      <DashboardIcon name={item.icon} className="size-4 text-[#84E855]" />
                      {item.label}
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-4 text-center text-xs text-[#77777f]">No sections found</p>
                )}
              </div>
            )}
          </div>
        )}

        <div className="relative min-h-0 flex-1 overflow-hidden">
          <div
            className={`flex h-full w-[200%] transition-transform duration-300 ease-out ${
              nested && !collapsed ? "-translate-x-1/2" : "translate-x-0"
            }`}
          >
            <div className={`h-full w-1/2 ${collapsed ? "px-2 py-3" : "px-3 py-4"}`}>
              {!collapsed && (
                <p className="mb-2 px-3 text-[10px] font-semibold tracking-[.14em] text-[#686870]">
                  MAIN NAVIGATION
                </p>
              )}
              <div className="space-y-1">
                {navRow(itemById("overview"))}
                {navRow(itemById("activity"))}

                {communityItems.length > 0 && (
                  <div>
                    <div
                      className={`group flex min-h-11 items-center rounded-xl text-[#a1a1aa] transition hover:bg-white/[.045] hover:text-white ${
                        collapsed ? "justify-center" : "px-3"
                      }`}
                      onMouseEnter={(event) =>
                        showTooltip("Community", event.currentTarget.getBoundingClientRect().top)
                      }
                      onMouseLeave={() => setTooltip(null)}
                    >
                      <DashboardIcon
                        name="users"
                        className="size-[18px] shrink-0 text-[#8e8e96] group-hover:text-[#84E855]"
                      />
                      {!collapsed && (
                        <>
                          <span className="ml-3 min-w-0 flex-1 text-[13px] font-medium">
                            Community
                          </span>
                          <span className="mr-2 size-1.5 rounded-full bg-[#84E855] shadow-[0_0_7px_#84E855]" />
                          <button
                            type="button"
                            onClick={() => setCommunityOpen((open) => !open)}
                            className="grid size-7 cursor-pointer place-items-center rounded-md text-[#77777f] hover:bg-white/[.06] hover:text-white"
                            aria-label={`${communityOpen ? "Collapse" : "Expand"} community sections`}
                          >
                            <span
                              className={`text-xs transition-transform ${communityOpen ? "rotate-0" : "rotate-180"}`}
                            >
                              ^
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setNested(true)}
                            className="grid size-7 cursor-pointer place-items-center rounded-md text-[#77777f] hover:bg-white/[.06] hover:text-white"
                            aria-label="Open community panel"
                          >
                            <span>›</span>
                          </button>
                        </>
                      )}
                    </div>
                    {!collapsed && (
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-250 ${
                          communityOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="relative mt-1 ml-5 space-y-0.5 border-l border-white/10 pl-4">
                            {communityItems.map((item, index) => (
                              <button
                                type="button"
                                key={item.id}
                                onClick={() => selectItem(item.id)}
                                className={`glass-tree-item relative flex min-h-9 w-full cursor-pointer items-center rounded-lg px-2 text-left text-xs transition ${
                                  activeId === item.id
                                    ? "text-white"
                                    : "text-[#85858d] hover:bg-white/[.04] hover:text-[#d7d7db]"
                                }`}
                              >
                                <span className="absolute top-1/2 -left-4 h-px w-3 bg-white/10" />
                                <span className="truncate">{item.label}</span>
                                {index === 0 && (
                                  <span className="ml-auto grid size-5 place-items-center rounded-full bg-[#84E855] text-[9px] font-bold text-[#10200a]">
                                    2
                                  </span>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {navRow(itemById("messages"))}
                {navRow(itemById("economy"))}
                {navRow(itemById("audit"), true)}
                {navRow(itemById("permissions"))}
              </div>
            </div>

            <div className="flex h-full w-1/2 flex-col p-3">
              <button
                type="button"
                onClick={() => setNested(false)}
                className="mb-4 grid size-9 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/[.04] text-[#b4b4ba] transition hover:bg-white/[.08] hover:text-white"
                aria-label="Back to main navigation"
              >
                <DashboardIcon name="arrow" className="size-4 rotate-180" />
              </button>
              <p className="px-2 text-[10px] font-semibold tracking-[.14em] text-[#686870]">
                COMMUNITY
              </p>
              <h3 className="mt-2 px-2 text-lg font-bold text-white">Community tools</h3>
              <p className="mt-1 px-2 text-xs leading-5 text-[#85858d]">
                Manage access, giveaways, claims, and community records.
              </p>
              <div className="mt-5 space-y-1">{communityItems.map((item) => navRow(item))}</div>
              <button
                type="button"
                onClick={() => {
                  if (communityItems[0]) selectItem(communityItems[0].id);
                  setNested(false);
                }}
                className="mt-auto min-h-11 cursor-pointer rounded-full bg-[#84E855] px-4 text-sm font-bold text-[#10200a] shadow-[0_0_24px_#84E85524] transition hover:brightness-110"
              >
                Open community
              </button>
            </div>
          </div>
        </div>

        <div className={`shrink-0 border-t border-white/[.07] ${collapsed ? "p-2" : "p-3"}`}>
          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-semibold tracking-[.14em] text-[#686870]">
              UTILITIES
            </p>
          )}
          <div className="space-y-1">
            {navRow(itemById("settings"))}
            <button
              type="button"
              onClick={onHelp}
              onMouseEnter={(event) =>
                showTooltip("Help", event.currentTarget.getBoundingClientRect().top)
              }
              onMouseLeave={() => setTooltip(null)}
              className={`group flex min-h-11 w-full cursor-pointer items-center rounded-xl text-[#a1a1aa] transition hover:bg-white/[.045] hover:text-white ${
                collapsed ? "justify-center" : "gap-3 px-3"
              }`}
            >
              <DashboardIcon name="help" className="size-[18px] text-[#8e8e96]" />
              {!collapsed && <span className="text-[13px] font-medium">Help</span>}
            </button>
          </div>
          {!collapsed && (
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-white/[.06] bg-black/15 px-3 py-2">
              <span className="size-2 rounded-full bg-[#84E855] shadow-[0_0_8px_#84E855]" />
              <span className="text-[10px] capitalize text-[#8e8e96]">{role} access</span>
            </div>
          )}
        </div>
      </aside>

      {tooltip && collapsed && (
        <div
          className="fixed left-[96px] z-[90] -translate-y-1/2 rounded-full border border-white/10 bg-[#171717]/80 px-3 py-2 text-xs font-medium text-white shadow-2xl backdrop-blur-2xl"
          style={{ top: tooltip.top + 22 }}
        >
          {tooltip.label}
        </div>
      )}

      {previewTop !== null && !collapsed && (
        <div
          className="fixed left-[308px] z-[90] w-[220px] rounded-2xl border border-white/10 bg-[#171717]/70 p-4 shadow-2xl backdrop-blur-2xl motion-safe:animate-[enter_180ms_ease-out_both]"
          style={{ top: Math.min(previewTop, window.innerHeight - 190) }}
          onMouseEnter={() => {
            if (previewTimer.current) clearTimeout(previewTimer.current);
          }}
          onMouseLeave={() => {
            previewTimer.current = setTimeout(() => setPreviewTop(null), 120);
          }}
        >
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-[#84E855]/10 text-[#84E855]">
              <DashboardIcon name="audit" className="size-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-white">Audit history</p>
              <p className="text-[10px] text-[#85858d]">Staff operations</p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#a1a1aa]">
            Review administrative changes and workflow events for this server.
          </p>
        </div>
      )}
    </>
  );
}

function PageScrollIndicator() {
  const [metrics, setMetrics] = useState({
    top: 8,
    height: 48,
    maxScroll: 0,
    travel: 0,
    progress: 0,
  });
  const drag = useRef<{ y: number; scroll: number } | null>(null);

  useEffect(() => {
    const update = () => {
      const viewport = window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(0, pageHeight - viewport);
      const height = Math.max(42, Math.min(120, (viewport / pageHeight) * viewport));
      const travel = Math.max(0, viewport - height - 16);
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      setMetrics({
        top: 8 + travel * progress,
        height,
        maxScroll,
        travel,
        progress,
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const startDrag = (event: PointerEvent<HTMLButtonElement>) => {
    drag.current = { y: event.clientY, scroll: window.scrollY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveDrag = (event: PointerEvent<HTMLButtonElement>) => {
    if (!drag.current || metrics.travel === 0) return;
    const nextScroll =
      drag.current.scroll + ((event.clientY - drag.current.y) / metrics.travel) * metrics.maxScroll;
    window.scrollTo({ top: nextScroll });
  };
  const stopDrag = () => {
    drag.current = null;
  };

  if (metrics.maxScroll === 0) return null;

  return (
    <button
      type="button"
      role="scrollbar"
      aria-label="Page scroll position"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(metrics.progress * 100)}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      className="orbit-page-thumb fixed right-[3px] z-[80] w-[4px] cursor-grab rounded-full border-0 p-0 active:cursor-grabbing"
      style={{ top: metrics.top, height: metrics.height }}
    />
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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [access, setAccess] = useState<DashboardAccess>({
    role: "staff",
    allowedSections: navItems.filter((item) => !item.ownerOnly).map((item) => item.id),
  });
  const isStaff = access.role === "owner" || access.role === "staff";
  const visibleNavItems =
    access.role === "owner"
      ? navItems
      : access.role === "staff"
        ? navItems.filter((item) => !item.ownerOnly)
        : navItems.filter((item) => !item.ownerOnly && access.allowedSections.includes(item.id));
  const activeItem =
    visibleNavItems.find((item) => item.id === activeId) ?? visibleNavItems[0] ?? navItems[0];
  const switchRolePreview = (role: "owner" | "staff" | "member") => {
    const nextAccess: DashboardAccess =
      role === "owner"
        ? { role, allowedSections: navItems.map((item) => item.id) }
        : role === "staff"
          ? {
              role,
              allowedSections: navItems.filter((item) => !item.ownerOnly).map((item) => item.id),
            }
          : {
              role,
              allowedSections: ["overview", "giveaways", "claims", "donations"],
            };
    setAccess(nextAccess);
    setActiveId(nextAccess.allowedSections[0] ?? "overview");
  };
  useEffect(() => {
    document.documentElement.classList.add("orbit-dashboard-scroll");
    return () => document.documentElement.classList.remove("orbit-dashboard-scroll");
  }, []);

  return (
    <div className="dashboard-shell min-h-svh text-[#f1edf5]">
      <PageScrollIndicator />
      <div aria-hidden="true" className="dashboard-orbit-ambient">
        <span />
        <span />
        <span />
        <i />
      </div>
      <DesktopSidebar
        visibleItems={visibleNavItems}
        activeId={activeId}
        onSelect={setActiveId}
        onHelp={onHelp}
        role={access.role}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)}
      />
      <header
        className={`liquid-topbar sticky top-4 z-50 mx-4 mt-4 overflow-hidden transition-[margin] duration-300 ${
          sidebarCollapsed ? "lg:ml-[100px]" : "lg:ml-[312px]"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center px-4 sm:px-6 lg:px-8 justify-start">
          <div className="flex items-center gap-3 lg:hidden">
            <span className="grid size-9 place-items-center rounded-xl border border-[#84E855]/25 bg-[#84E855]/10 text-[#84E855] shadow-[0_0_20px_#84E85514]">
              <DashboardIcon name="orbit" className="size-[21px]" />
            </span>
            <span className="font-display text-xl font-bold tracking-[-.04em]">
              orbit<span className="text-[#84E855]">.</span>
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
            <label className="mr-1 hidden items-center gap-2 rounded-lg border border-white/8 bg-white/[.025] px-2 sm:flex">
              <span className="hidden font-mono text-[8px] tracking-[.13em] text-[#706677] xl:inline">
                ROLE PREVIEW
              </span>
              <select
                value={access.role === "owner" ? "owner" : isStaff ? "staff" : "member"}
                onChange={(event) =>
                  switchRolePreview(event.target.value as "owner" | "staff" | "member")
                }
                className="min-h-9 cursor-pointer bg-transparent text-xs font-semibold text-[#b7adbd] outline-none"
                aria-label="Preview dashboard role"
              >
                <option value="owner" className="bg-[#17131d]">
                  Owner
                </option>
                <option value="staff" className="bg-[#17131d]">
                  Staff
                </option>
                <option value="member" className="bg-[#17131d]">
                  Member
                </option>
              </select>
            </label>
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
        className="relative z-40 border-b border-white/8 bg-[#0e0c13]/88 backdrop-blur-xl lg:hidden"
      >
        <div className="mobile-scroll-strip flex w-full overflow-x-auto">
          {visibleNavItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className={`inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 border-y-0 border-r border-l-0 border-white/8 px-4 text-sm transition ${
                activeId === item.id
                  ? "bg-[#8f70d1]/16 text-[#e4dafb] shadow-[inset_0_-2px_0_#a88ce2]"
                  : "bg-transparent text-[#aaa0b1]"
              }`}
            >
              <DashboardIcon name={item.icon} className="size-[17px]" />
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <div
        className={`relative z-10 mx-auto max-w-[1600px] px-4 py-6 transition-[padding] duration-300 sm:px-6 lg:max-w-none lg:px-8 lg:py-8 ${
          sidebarCollapsed ? "lg:pl-[100px]" : "lg:pl-[312px]"
        }`}
      >
        <main className="mx-auto min-w-0 max-w-[1320px]">
          {activeId !== "overview" && (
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
          )}
          {activeId === "overview" ? (
            <Overview isStaff={isStaff} onOpenGiveaways={() => setActiveId("giveaways")} />
          ) : activeId === "messages" ? (
            <MessagesPage />
          ) : activeId === "economy" ? (
            <EconomyPage isStaff={isStaff} />
          ) : activeId === "permissions" && access.role === "owner" ? (
            <RoleVisibilityPage />
          ) : (
            <ModulePage item={activeItem} />
          )}
        </main>
      </div>
    </div>
  );
}
