# Orbit dashboard frontend contract

This file describes the frontend behavior the backend agent must preserve and the data it should provide. The current application is a React + Vite prototype. UI preview values are not authoritative.

## Authentication and access

- Authentication must use the existing Discord OAuth session cookie. Do not return or store session tokens in browser storage.
- `GET /api/me` is the authority for the signed-in account, membership, status, and permission.
- The frontend recognizes these role values: `owner`, `staff`, `giveaway_manager`, `viewer`, and `member`.
- `owner` receives the owner dashboard, including the owner-only role-visibility module.
- `staff` receives the staff dashboard but must never receive the owner-only role-visibility module.
- Non-staff accounts receive only the section IDs returned by the backend. Hiding navigation is only a UI behavior; every API route must still enforce authorization.
- A denied, pending, expired, or removed account must not receive protected dashboard data.

Recommended authenticated response:

```json
{
  "discord_id": "string",
  "username": "string",
  "status": "approved",
  "permission": "staff",
  "dashboard_sections": [
    "overview",
    "activity",
    "messages",
    "access",
    "giveaways",
    "claims",
    "donations",
    "audit",
    "permissions"
  ],
  "csrf_token": "string"
}
```

Valid section IDs are:

- `overview`
- `activity`
- `messages`
- `access`
- `giveaways`
- `claims`
- `donations`
- `audit`
- `economy`
- `settings`
- `permissions` (owner only)

Unknown section IDs should be ignored by the frontend. The backend must never treat a client-provided section list as authorization.

## Role behavior

### Owner

- Receives the full operations navigation, including `permissions`.
- Can edit the server-owned visibility matrix for listed backend roles.
- Owner status must be verified from the authenticated session on every read and write.

### Staff

- Receives staff operations navigation but never `permissions`.
- May receive connection health, giveaway management, access review, audit history, and message automation tools when their server-side permission allows it.
- Owner-only actions and data remain inaccessible even if a staff client manually requests the route.

### Members and other non-staff roles

- The frontend renders only `dashboard_sections` returned by the backend.
- Connection-health controls and the giveaway-management overview panel are hidden.
- Data returned from shared endpoints must already be scoped to the signed-in account.
- Winner claims, giveaway requests, and donation records must return only the current account's records unless staff authorization is confirmed.

## Owner role visibility

The Role Visibility page is owner-only. It controls which sections appear for each backend-defined role. The backend remains authoritative: a visible section does not grant permission to its API routes, and a hidden section does not replace route authorization.

Suggested routes:

- `GET /api/dashboard/role-visibility` — owner only
- `PUT /api/dashboard/role-visibility` — owner only, CSRF required

Recommended response:

```json
{
  "roles": [
    {
      "id": "staff",
      "label": "Staff",
      "sections": [
        "overview",
        "activity",
        "messages",
        "access",
        "giveaways",
        "claims",
        "donations",
        "audit"
      ]
    },
    {
      "id": "giveaway_manager",
      "label": "Giveaway manager",
      "sections": ["overview", "giveaways", "claims", "donations"]
    },
    {
      "id": "viewer",
      "label": "Viewer",
      "sections": ["overview", "claims", "donations"]
    },
    {
      "id": "member",
      "label": "Member",
      "sections": ["overview", "giveaways", "claims", "donations"]
    }
  ],
  "available_sections": [
    "overview",
    "activity",
    "messages",
    "access",
    "giveaways",
    "claims",
    "donations",
    "audit",
    "economy",
    "settings"
  ],
  "updated_at": "ISO-8601"
}
```

Recommended update body:

```json
{
  "roles": {
    "staff": [
      "overview",
      "activity",
      "messages",
      "access",
      "giveaways",
      "claims",
      "donations",
      "audit"
    ],
    "giveaway_manager": ["overview", "giveaways", "claims", "donations"],
    "viewer": ["overview", "claims", "donations"],
    "member": ["overview", "giveaways", "claims", "donations"]
  }
}
```

Requirements:

- Reject the request unless the authenticated account is the configured owner.
- Never allow `permissions` to be assigned to a non-owner role.
- Validate every role and section ID against backend-owned allowlists.
- Return the effective visibility matrix after an update.
- Record an audit event containing the owner actor ID and before/after visibility state.
- `GET /api/me` should return the effective `dashboard_sections` for the signed-in role after applying this matrix.

## Overview analytics

The overview is prepared for dynamic activity data. A future endpoint may use:

`GET /api/dashboard/overview?period=7d|30d|90d`

Recommended response:

```json
{
  "period": "30d",
  "metrics": {
    "messages": { "value": 132000, "change_percent": -29, "series": [120, 140, 98] },
    "voice_seconds": { "value": 2790000, "change_percent": 48, "series": [80, 110, 90] },
    "new_members": { "value": 849, "change_percent": -43, "series": [12, 18, 9] },
    "reactions": { "value": 5500, "change_percent": -39, "series": [40, 65, 51] }
  },
  "activity_series": [
    { "timestamp": "ISO-8601", "messages": 0, "voice_seconds": 0, "reactions": 0 }
  ],
  "top_message_channels": [
    {
      "channel_id": "string",
      "name": "main-chat",
      "value": 71300,
      "share": 61,
      "change_percent": -42
    }
  ],
  "top_reaction_channels": [
    {
      "channel_id": "string",
      "name": "main-chat",
      "value": 3200,
      "share": 77,
      "change_percent": -37
    }
  ]
}
```

Requirements:

- Return `null` for unavailable values; do not convert unavailable data to zero.
- Period boundaries and comparison windows must be consistent and documented.
- Channel names are backend-provided text and must be scoped to the configured server.
- Member-facing analytics must be omitted unless `overview` is included in `dashboard_sections`.

## Messages module

The UI includes auto responses and an embed builder. These controls are preview-only until backend routes exist.

Suggested routes:

- `GET /api/message-automations`
- `POST /api/message-automations`
- `POST /api/message-automations/{id}`
- `POST /api/message-automations/{id}/toggle`
- `DELETE /api/message-automations/{id}`
- `POST /api/embeds/preview` for server-normalized preview payloads
- `POST /api/embeds` to save or publish an embed

All writes must require the authenticated session, CSRF protection, configured-server membership, and an explicit server-side permission. Validate trigger length, response length, embed field limits, URLs, button definitions, mentions, and allowed Discord components. Never trust role or server IDs supplied by the browser.

## Request behavior

- Send cookies with `credentials: "include"`.
- JSON writes send `Content-Type: application/json` and `X-CSRF-Token`.
- Backend errors use a safe JSON `{ "error": "message" }` response.
- Do not return secrets, OAuth tokens, secret-code hashes, encryption keys, or unrestricted winner-form responses.
- Loading, unavailable, empty, denied, and unknown states are distinct. Zero is a real value.
