# README: Figma dashboard build brief

> **Design handoff only.** Create the dashboard design and website from scratch
> in Figma. Do not treat this file as a request to modify this repository's
> HTML/CSS or to add backend routes.

Backend capability inventory checked against `origin/beta` and the current
`test` branch (`7682122a90e55f542432ac49ac9d1d93b6fa4e08`). Backend API code is
unchanged between those revisions.

## Product frame

Design this as a **general-purpose Discord server bot dashboard**. Give server
health and the bot's available tools equal footing; giveaways are one community
module, not the product identity. The current backend is configured for one
Discord server per deployment. It does not expose a server name, icon, server
ID, member count, member directory, moderation controls, or server settings.
Use a neutral server identity treatment unless a future API supplies those
fields.

## Visual direction

Use the user's attached dark winter/operations screenshot as inspiration for
its overall composition and atmosphere, not as a template to reproduce:

- A slim horizontal primary header, with a server identity/status band below.
- A persistent left module sidebar and a content area with compact overview
  metrics.
- Deep winter navy (`#07131d`), layered blue panels (`#0c1e2b`, `#102838`),
  cool blue borders (`#254052`), pale text (`#e8f1f5`), and muted labels
  (`#9ab0bd`). Keep amber (`#e9b957`) for active states and key actions.
- A quiet, original snowflake/seasonal motif can add atmosphere. Keep it
  decorative and low-contrast; do not copy any screenshot logo, art, text,
  brand, domain-specific feature, or exact layout.
- Use a legible contemporary sans-serif, clear hierarchy, restrained panels,
  and left-aligned content. Avoid making every item a card or using tiny
  all-caps labels as decoration.

At desktop size, use the four metrics the backend can actually support:
**Discord bot**, **configured server**, **active giveaways**, and
**pending access** (show the last metric only to authorized staff). Scheduled
giveaways and total participants can be secondary details. The health endpoint
does not return a server name, icon, or ID; use a neutral “Your Discord server”
identity, not invented server metadata.

At mobile size, collapse the module sidebar into a horizontally scrollable
navigation row, keep controls touch-sized, arrange the snapshot in two
columns, and stack content without horizontal page overflow. Show visible
keyboard focus, preserve heading/landmark semantics, and respect reduced-motion
preferences.

The existing frontend supports an overview, giveaway management, personal
winner claims, staff access review, owner dashboard-user administration, and
audit history. The design must not make economy or giveaways appear to be the
whole bot.

## Suggested information architecture and capability status

| Area | Capability today | What the design may show |
|---|---|---|
| Server overview | **HTTP available** | Bot and configured-server connectivity (`online`, `offline`, `unknown`); active/scheduled giveaway counts and participant totals derived from `/api/giveaways`; pending access count for owner/staff only. There is no general activity volume or member-count metric. |
| Activity | **Some bot-only tracking; limited HTTP** | The bot records member message and voice activity internally to evaluate giveaway eligibility; these facts are not exposed as dashboard metrics or a member-activity feed. `/api/audit-log` and `/api/workflow-audit` expose administrative/workflow events to approved staff, not general message or moderation history. |
| Access and dashboard roles | **HTTP available, owner/staff** | Review pending dashboard-access requests, choose an allowed dashboard permission, deny a request, list dashboard users (owner only), and revoke another user's dashboard sessions (owner only). |
| Server configuration | **Future / not exposed in dashboard HTTP API** | Bot, channel, owner, manager-role, economy currency, and shop settings are environment/configuration values. Do not design editable settings or role/channel pickers as working dashboard actions. |
| Moderation and member administration | **Future / not implemented in dashboard API** | No member directory, warnings, timeouts, kicks, bans, or moderation-log endpoints were found. Do not show functional controls or fabricated member data. |
| Giveaways | **HTTP available** | Browse/search/filter, create, cancel eligible giveaways, draw ended giveaways, save/reuse/delete templates, submit/review giveaway requests, and let winners view/submit their own claims. Some flows require configured Discord channels or encryption. |
| Economy and shop | **Bot-only commands; dashboard REST is future work** | The bot supports `/economy balance`, `/economy grant`, `/economy take`, `/economy set`, `/economy restock`, `/economy history`, `/economy supply`, `/market`, `-buy`, and `-addb`. These do not imply a dashboard API. Currency, inventory, and transactions exist internally, but no HTTP route exposes them. |
| Donation workflow | **HTTP available; not a balance transfer** | `/api/donations` records a member-submitted amount for staff review. Confirming it records an allocation and reason; it does not credit a member's balance. Keep this separate from economy balances, purchases, and transaction history. |
| Economy transaction history / supply | **Bot-only commands** | Staff can run `/economy history` and `/economy supply` in Discord. No dashboard REST endpoint exists for member balances, shop products/inventory, transactions, supply, adjustments, or purchase history. |
| Owner/staff tools | **HTTP available, gated** | Access request review, dashboard-user list/session revocation, audit history, giveaway-request and donation review, and staff access to winner-form responses. Sensitive winner responses should be a deliberate, permission-gated view—not a dashboard metric or broad activity preview. |

## HTTP contract

Routes below are implemented by `discord_dashboard/app.py` on both the current
`test` content and its `beta` base. Authenticated requests use the session
cookie automatically; write requests are JSON and require CSRF.

### Session, health, and access

| Method and route | Gate | Response / request shape |
|---|---|---|
| `GET /api/health` | Public | `{backend, bot, server}`; status values are `online`, `offline`, or `unknown`. A healthy API does not mean the bot/server is connected. |
| `GET /api/temporary-owner-access/status` | Public | `{enabled: boolean}`; reveals only whether the temporary access feature is configured. |
| `POST /api/temporary-owner-access` | Public entry point; backend validates the configured owner key, rate limits failures, and issues a short session | JSON `{key: string}`. Never prefill, persist, log, or fetch the key. It is not part of `GET /api/me` and this entry point has its own validation path. |
| `GET /login` then `GET /oauth/callback` | Discord OAuth | Redirect flow; callback verifies OAuth state and configured-server membership before creating a session. |
| `GET /api/me` | Signed-in session and configured-server membership | `{discord_id, username, status, permission, csrf_token}`. `status` is `pending`, `approved`, or `denied`; `permission` is `owner`, `staff`, `giveaway_manager`, or `viewer`. |
| `POST /logout` | Signed-in session + CSRF | JSON `{}`; response `{ok: true}` and expires session/CSRF cookies. |

### Access administration and audit

| Method and route | Gate | Response / request shape |
|---|---|---|
| `GET /api/access-requests` | Approved owner/staff | `{requests: [{discord_id, username, created_at}]}`; pending requests only. |
| `POST /api/access-requests/{discord_id}/approve` | Approved owner/staff + grant hierarchy | JSON `{permission: "viewer" | "giveaway_manager" | "staff"}`; response `{user: ...}`. Staff may grant viewer or giveaway manager; only owners may grant staff. |
| `POST /api/access-requests/{discord_id}/deny` | Approved owner/staff | JSON `{}`; response `{ok: true}`. |
| `GET /api/dashboard-users` | Approved owner only | `{users: [{discord_id, username, permission, status, updated_at}]}`. |
| `POST /api/dashboard-users/{discord_id}/revoke-sessions` | Approved owner only; cannot target current owner | JSON `{}`; response `{ok: true}`. |
| `GET /api/audit-log?limit={1..200}&before_id={id}` | Approved owner/staff | `{events: [{id, actor_id, action, resource_id, created_at}]}`. Default limit is 100; events are newest first. `before_id` is optional pagination. |
| `GET /api/workflow-audit?limit={1..100}&before_id={id}&resource_type={type}&resource_id={id}` | Approved owner/staff | `{events: [{id, event_type, actor_id, resource_type, resource_id, before_state, after_state, reason, created_at}]}`; all filters except limit are optional. Treat state payloads as structured details, not as UI copy. |

### Giveaways and requests

| Method and route | Gate | Response / request shape |
|---|---|---|
| `GET /api/giveaways` | Signed-in configured-server member | `{giveaways: [...]}`; includes all statuses. Each public item contains `id`, title/description/prize, `status`, `starts_at`, `ends_at`, `winner_count`, `participant_count`, configured limits, `drop_mode`, `requires_secret_code`, and public eligibility/repeat/presentation/message/winner settings. Secret-code hashes/salts are not returned. |
| `GET /api/giveaways/{giveaway_id}` | Signed-in member | `{giveaway: ...}`. |
| `POST /api/giveaways` | Giveaway manager (owner/staff, approved dashboard grant, or configured manager-role/user grant) | JSON object; minimal shape: `{title, prize, winner_count?, starts_at?, ends_at? | duration_seconds?, description?, maximum_participants?, minimum_participants?, drop_mode?, eligibility?, repeat?, presentation?, messages?, winner?, secret_code?}`. `title` max 100 chars, `prize` max 200, `description` max 4000, and a future end (`ends_at` or positive `duration_seconds`) is required. Response `201 {giveaway: ...}`. Templates may also supply `template_id`; nested options are validated by the backend. |
| `POST /api/giveaways/{giveaway_id}/cancel` | Giveaway manager; only active or scheduled items | JSON `{}`; response `{ok: true}`. |
| `POST /api/giveaways/{giveaway_id}/draw` | Giveaway manager; ended item | JSON `{}`; response `{winners: [discord_id, ...]}`. Do not show a draw action for active/scheduled giveaways. |
| `GET /api/giveaway-templates` | Giveaway manager | `{templates: [{id, name, settings, created_by, created_at, updated_at}]}`. |
| `POST /api/giveaway-templates` | Giveaway manager | JSON `{name, giveaway_id}`; response `201 {template: ...}`. |
| `DELETE /api/giveaway-templates/{template_id}` | Giveaway manager | response `{ok: true}`. |
| `GET /api/giveaway-requests` | Signed-in member; requester sees own requests, approved owner/staff see all | `{requests: [{id, created_by, channel_type, draft, note, status, created_at, reviewed_at, reviewed_by, decision_reason, approved_giveaway}]}`. |
| `POST /api/giveaway-requests` | Signed-in member; request channel must be configured | JSON `{giveaway: {title, prize, ...supported giveaway draft fields}, channel_type: "small" | "big", note?: string}`; note max 500 chars. No `secret_code` or `template_id`. Response `201 {request: ...}`. |
| `POST /api/giveaway-requests/{request_id}/approve` | Approved owner/staff; chosen destination must be configured | JSON `{giveaway?: {supported edits}, channel_type?: "small" | "big", reason: string}`; response `{giveaway: ...}`. |
| `POST /api/giveaway-requests/{request_id}/decline` | Approved owner/staff | JSON `{reason: string}`; response `{request: ...}`. |

Giveaway requests may be `pending`, `approved`, or `declined`. A request
approval publishes the resulting giveaway through the backend/outbox. Existing
creation also validates optional activity/role eligibility, repeat settings,
presentation, messages, and winner options. The bot tracks messages and voice
time internally and derives account age/server tenure to evaluate giveaway
entries; these are not general dashboard activity endpoints. Server-tag and
top.gg vote requirements cannot be verified from Discord data and must not be
presented as working without a provider.

### Winner claims and forms

| Method and route | Gate | Response / request shape |
|---|---|---|
| `GET /api/winner-claims` | Signed-in member | `{claims: [{giveaway_id, position, round, claim_deadline, status, title, prize, form_questions}]}`; only that account's pending, notified claims are returned. |
| `POST /api/winner-claims/{giveaway_id}/claim` | The signed-in winner; claim must still be open | JSON `{}` for a claim with no form, or `{responses: {question_id: string}}` for a configured form; response `{ok: true}`. Form responses are encrypted at rest when configured. |
| `GET /api/giveaways/{giveaway_id}/winner-forms` | Approved owner/staff; form encryption must be configured | `{responses: [{discord_id, submitted_at, expires_at, responses: {question_id: string}}]}`. This is sensitive personal data; require explicit access and avoid exposing it in a broad dashboard feed. |

### Donation review records (not economy balances)

| Method and route | Gate | Response / request shape |
|---|---|---|
| `GET /api/donations` | Signed-in member; own records, or all records for approved owner/staff | `{donations: [{id, donor_id, amount, currency_name, currency_symbol, note, status, created_at, resolved_at, resolved_by, allocation, resolution_reason}]}`. |
| `POST /api/donations` | Signed-in member; giveaway request channel must be configured | JSON `{amount: positive integer, note?: string}`; response `201 {donation: ...}`. This records a proposed in-system amount; it does not transfer or change balances. |
| `POST /api/donations/{donation_id}/confirm` | Approved owner/staff | JSON `{allocation: "giveaway" | "shop" | "exclusive_shop", reason: string}`; response `{donation: ...}`. |
| `POST /api/donations/{donation_id}/decline` | Approved owner/staff | JSON `{reason: string}`; response `{donation: ...}`. |

## Auth, errors, and states

- The browser API client sends `credentials: "include"` for requests. OAuth
  creates an HTTP-only dashboard session cookie and a CSRF cookie; the
  dashboard receives a CSRF token from `/api/me` and sends it as
  `X-CSRF-Token` with JSON mutations. Preserve this flow; do not put session
  tokens in local storage.
- Cross-origin hosting requires the exact HTTPS frontend origin in
  `DASHBOARD_FRONTEND_URL`. Credentialed CORS permits `GET, POST, OPTIONS` and
  `Content-Type, X-CSRF-Token`; `wispbyte/config.js` supplies only the HTTPS API
  origin. Cookies must remain secure. Backend errors are JSON `{error: string}`
  and map to `400` invalid input, `401` missing/invalid session,
  `403` permission/CSRF/membership denial, `404` missing record,
  `502` Discord authorization failure, and `503` unavailable membership or
  OAuth/configuration. Network/CORS/timeouts can fail before an HTTP response.
- A `DELETE /api/giveaway-templates/{template_id}` route exists, but the
  current CORS preflight allow-methods list omits `DELETE`. Do not promise
  cross-origin template deletion in the website until the backend CORS policy
  is updated.
- Design explicit loading, empty, retry/error, pending-review, denied-access,
  offline, unknown, and permission-restricted states. `0` is a real count;
  `unknown`/unavailable is not zero. Avoid optimistic success when an API
  mutation fails.
- Encode IDs as path components, render backend/user-provided text as text,
  and do not assume response lists are unbounded or that a user can grant
  their own permission.

## Figma must not assume

1. A server name, icon, ID, member count, online member list, general activity
   graph, moderation feed, or editable configuration endpoint.
2. Economy/shop balances, products, stock, transaction history, or supply are
   available through the dashboard REST API. They are bot commands/internal
   storage today; plan dashboard UI as a future module until an API contract is
   added.
3. Donation-review amounts are balances, donations alter member balances, or
   an economy/shop management API exists.
4. Every logged-in account is a manager; server-side permission checks remain
   authoritative. Only owners see the dashboard-user list; owner/staff see
   access queues, dashboard audit, and workflow audit.
5. Winner forms are public or ordinary activity data. They contain potentially
   sensitive responses and require configured encryption plus staff access.
6. Carrier/shipping, vouchers, or other screenshot-specific features are
   implemented. They are not represented by these routes.

## Current frontend economy prototype (backend handoff)

The Vite dashboard now includes a **frontend-only Economy & Shop prototype** in
`src/Dashboard.tsx`. It uses sample values and local React state; none of the
controls below currently persist or call an HTTP endpoint. The UI must keep its
“sample member” / API-unavailable treatment until authenticated backend routes
exist.

### Implemented UI

- The Economy & Shop module is visible in dashboard navigation.
- Every signed-in role can see a personal Wallet preview with balance, weekly
  earnings, recent activity, and a hoverable earnings chart.
- Staff/owner previews include supply and spending charts with weekly, monthly,
  and custom-range controls.
- Every economy chart supports pointer hover. The UI animates a guide, point,
  and tooltip showing the period, value, date, and UTC time. The backend should
  return timestamped points rather than preformatted axis labels so the client
  can localize and format them.
- Member search currently exposes one sample result:
  `@placeholder_username` / `123456789012345678`.
- Opening the sample member shows profile identity, lifetime earnings, message
  count, wallet rank, a dedicated balance-management block, message activity,
  active channels, and inventory.
- The balance block supports add, deduct, and replace modes, quick amounts, an
  optional administrative reason, a calculated post-change preview, and a
  collapsible 30-day graph.
- Balance transaction history is directly below the balance graph and is
  controlled by the same Show graph / Hide graph disclosure.
- The messages-sent chart is paired with most-active-channel statistics.
- Inventory supports incrementing/decrementing quantities and adding a custom
  item. These mutations are local preview state only.
- The mobile module strip hides its scrollbar while remaining horizontally
  scrollable.

### Backend capabilities required

All routes must require an authenticated configured-server member. Member
directory and economy-wide analytics must be restricted to approved
owner/staff roles; mutation routes must also require CSRF and server-side
authorization. Suggested contracts:

| Method and route | Purpose / suggested shape |
|---|---|
| `GET /api/economy/me?from=&to=&interval=` | Personal wallet: `{balance, rank, earned, spent, points: [{timestamp, balance, earned}], recent_transactions}`. |
| `GET /api/economy/analytics?from=&to=&interval=` | Staff analytics: `{circulation_points: [{timestamp, amount}], spending_points: [{timestamp, amount}]}`. |
| `GET /api/economy/members?q=&limit=&cursor=` | Staff member lookup: `{members: [{discord_id, username, avatar_url, balance}], next_cursor}`. Search must be bounded and paginated. |
| `GET /api/economy/members/{discord_id}?from=&to=&interval=` | Staff detail: identity, current balance, lifetime earned, wallet rank, balance points, message points, active channels, and inventory. |
| `GET /api/economy/members/{discord_id}/transactions?limit=&before_id=` | Paginated balance history with `{id, type, amount, balance_after, reason, actor_id, created_at}`. |
| `POST /api/economy/members/{discord_id}/balance` | Staff mutation: `{mode: "add" \| "deduct" \| "replace", amount: nonnegative integer, reason?: string}`; return authoritative `{balance, transaction}`. |
| `POST /api/economy/members/{discord_id}/inventory` | Add a custom or catalog item with a validated identifier/name and quantity. |
| `POST /api/economy/members/{discord_id}/inventory/{item_id}` | Adjust or replace quantity; return the authoritative inventory item or deletion result. |

Balance and inventory writes must be transactional, idempotency-protected, and
audited with actor, target member, before/after state, reason, and timestamp.
The backend—not the browser—must prevent negative balances, invalid quantities,
unsafe custom item names, unauthorized role access, and concurrent lost
updates. Discord IDs must be treated as opaque strings. Avatar URLs and member
names must come from trusted backend responses and be rendered safely.
