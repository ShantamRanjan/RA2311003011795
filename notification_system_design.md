# Notification System Design

## Overview

A campus notification platform that fetches real-time notifications from the AFFORD evaluation service and presents them across two views: an **All Notifications** feed and a **Priority Inbox** — both built with Next.js 14, TypeScript, and Material UI.

---

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                  Browser (Client)                   │
│  AllNotificationsClient  │  PriorityInboxClient     │
│  (React components, MUI, fetch /api/notifications)  │
└───────────────────┬─────────────────────────────────┘
                    │ HTTP
┌───────────────────▼─────────────────────────────────┐
│              Next.js Server (App Router)             │
│  /api/notifications  →  lib/notifications.ts         │
│  /api/log            →  middleware/logger.ts         │
│  /app/page.tsx       (SSR shell + Log call)          │
│  /app/priority/page.tsx                              │
└───────────────────┬─────────────────────────────────┘
                    │ HTTP (Bearer token, env-var creds)
┌───────────────────▼─────────────────────────────────┐
│         AFFORD Evaluation Service (external)         │
│  POST /evaluation-service/auth                       │
│  GET  /evaluation-service/notifications              │
│  POST /evaluation-service/logs                       │
└─────────────────────────────────────────────────────┘
```

Credentials (email, rollNo, clientID, clientSecret) are stored exclusively in `.env.local` and never sent to the browser. The Next.js API routes act as a secure proxy.

---

## Components

| Component | Package | Responsibility |
|---|---|---|
| `Navbar` | component | Navigation between pages |
| `FilterBar` | component | Toggle filter for notification type |
| `PriorityControls` | component | Toggle for top-N selector (10 / 15 / 20) |
| `NotificationCard` | component | Single notification row with type badge |
| `AllNotificationsClient` | component | Pagination + filter state, fetches `/api/notifications` |
| `PriorityInboxClient` | component | Fetches 100 notifications, sorts by weight, slices top-N |

---

## Logging Middleware

Located in `logging_middleware/logger.ts` (standalone) and mirrored into `notification_app_fe/src/middleware/logger.ts`.

```
Log(stack, level, package, message)
  → POST /evaluation-service/logs  (Authorization: Bearer <token>)
```

- Token is fetched once via `/evaluation-service/auth` and cached in-memory.
- On 401, token is refreshed automatically (one retry).
- Logging is integrated from the **first function call** in every page and API route.
- Errors in logging never crash the application (try/catch).

**Usage examples:**
```ts
await Log("frontend", "info",  "page", "All Notifications page rendered");
await Log("frontend", "debug", "api",  "Fetched 20 notifications");
await Log("frontend", "error", "api",  "Notifications fetch failed: 500");
await Log("frontend", "warn",  "api",  "Token expired, retrying authentication");
```

---

## Priority Algorithm

Notifications are ranked using a weight table:

| Type | Weight |
|---|---|
| Placement | 3 (highest) |
| Result | 2 |
| Event | 1 (lowest) |

```
sorted = notifications
  .sort((a, b) => weight[b.Type] - weight[a.Type] || timestamp[b] - timestamp[a])
  .slice(0, topN)
```

Within the same type, newer notifications rank higher (timestamp descending).

---

## API Integration

### Notifications API
```
GET http://20.207.122.201/evaluation-service/notifications
  ?limit=<number>
  &page=<number>
  &notification_type=Event|Result|Placement
Authorization: Bearer <token>
```

### Auth API
```
POST http://20.207.122.201/evaluation-service/auth
{ email, name, rollNo, accessCode, clientID, clientSecret }
→ { token_type: "Bearer", access_token: "..." }
```

### Logs API
```
POST http://20.207.122.201/evaluation-service/logs
{ stack, level, package, message }
Authorization: Bearer <token>
```

---

## Data Flow

### All Notifications Page
1. SSR: `page.tsx` logs page render via `Log()`.
2. Client mounts `AllNotificationsClient`.
3. On mount / filter change / page change → `fetch(/api/notifications?...)`.
4. Next.js API route calls `fetchNotifications()` which authenticates + hits evaluation service.
5. Response rendered with `NotificationCard` components.

### Priority Inbox Page
1. SSR: `priority/page.tsx` logs page render.
2. Client mounts `PriorityInboxClient`.
3. Fetches up to 100 notifications (honoring type filter).
4. Client-side sorts by priority weight + timestamp, slices to topN.
5. Rendered with rank badges.

---

## Folder Structure

```
notification_app_fe/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout with ThemeRegistry + Navbar
│   │   ├── page.tsx             # All Notifications page (SSR shell)
│   │   ├── priority/page.tsx    # Priority Inbox page (SSR shell)
│   │   ├── theme-registry.tsx   # MUI + Emotion SSR setup
│   │   └── api/
│   │       ├── notifications/route.ts   # Proxy to evaluation-service
│   │       └── log/route.ts             # Client-side log relay
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── NotificationCard.tsx
│   │   ├── FilterBar.tsx
│   │   ├── PriorityControls.tsx
│   │   ├── AllNotificationsClient.tsx
│   │   └── PriorityInboxClient.tsx
│   ├── lib/
│   │   └── notifications.ts     # Server-side fetch + auth
│   ├── middleware/
│   │   └── logger.ts            # Log() function (server-side)
│   ├── theme/
│   │   └── theme.ts             # MUI theme definition
│   └── types/
│       └── index.ts             # Shared TypeScript types
└── .env.local.example           # Credential template (never commit .env.local)
```

---

## Technology Choices

| Concern | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | Server components + API routes keep credentials off-client |
| Language | TypeScript | Mandatory per evaluation spec |
| UI Library | Material UI v5 | Mandatory per evaluation spec |
| Styling | MUI `sx` prop only | Native CSS / Tailwind explicitly disallowed |
| State | React `useState` / `useEffect` | No external state manager needed at this scope |
| Auth | Server-side only, env vars | Prevents credential exposure in browser |
