# Atmanirbhar Village

Multilingual village-services prototype with a vinext frontend and FastAPI CRUD backend.

## FastAPI backend

The backend exposes consistent CRUD routes for 46 domain resources including citizens,
schemes, applications, jobs, products, orders, students, agriculture, health, Panchayat,
complaints, GIS assets, budgets and reports.

```bash
cd backend
python -m venv .venv
.venv/Scripts/pip install -r requirements.txt
.venv/Scripts/uvicorn app.main:app --reload
```

Open `http://127.0.0.1:8000/docs` for the interactive API documentation. Every resource uses
`POST/GET /api/v1/{resource}` and `GET/PATCH/DELETE /api/v1/{resource}/{id}`. SQLite is the
local default and PostgreSQL is selected automatically when `DATABASE_URL` is a PostgreSQL URL.

For a production-like local stack, set `OPENAI_API_KEY` in your shell and run `docker compose up
--build`. The API is available on port 8000 with PostgreSQL persistence. `render.yaml` provides a
Render Blueprint for the same API, managed PostgreSQL database and readiness check.

Copy `.env.example` to `.env.local` for frontend development. In production, set
`NEXT_PUBLIC_API_URL` to the deployed HTTPS FastAPI URL and set the backend's comma-separated
`CORS_ORIGINS` to the frontend domains that may call it.

Gram Mitra uses the OpenAI Responses API through FastAPI. Set `OPENAI_API_KEY` only on the
backend host and optionally select `OPENAI_MODEL`; never put the secret in a browser-facing
`NEXT_PUBLIC_*` variable. The assistant limits conversation history, validates input and gives
users explicit verification guidance for official, medical and emergency information.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
npm install
npm run dev
npm run build
```

This starter does not use `wrangler.jsonc`.

## Project shape

- `app/`: vinext frontend
- `backend/app/`: FastAPI, Gram Mitra and CRUD service
- `docker-compose.yml`: API and PostgreSQL local stack
- `render.yaml`: production deployment blueprint

## Workspace Auth Headers

OpenAI workspace sites can read the current user's email from
`oai-authenticated-user-email`.

SIWC-authenticated workspace sites may also receive
`oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty
`name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by
`oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Optional Dispatch-Owned ChatGPT Sign-In

Import the ready-to-use helpers from `app/chatgpt-auth.ts` when the site needs
optional or required ChatGPT sign-in:

- Use `getChatGPTUser()` for optional signed-in UI.
- Use `requireChatGPTUser(returnTo)` for server-rendered pages that should send
  anonymous visitors through Sign in with ChatGPT.
- Use `chatGPTSignInPath(returnTo)` and `chatGPTSignOutPath(returnTo)` for
  browser links or actions.
- Pass a same-origin relative `returnTo` path for the destination after sign-in
  or sign-out. The helper validates and safely encodes it.
- Mark protected pages with `export const dynamic = "force-dynamic"` because
  they depend on per-request identity headers.

Dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, `/callback`, the
OAuth cookies, and identity header injection. Do not implement app routes for
those reserved paths. Routes that do not import and call the helper remain
anonymous-compatible.

SIWC establishes identity only; it does not prove workspace membership. Use the
Sites hosting platform's access policy controls for workspace-wide restrictions,
or enforce explicit server-side membership or allowlist checks.

Use SIWC for account pages, user-specific dashboards, saved records, and write
actions tied to the current ChatGPT user. Leave public content anonymous.

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: verify the vinext build output
- `npm test`: build the frontend
- `python -m pytest -q -p no:cacheprovider`: verify backend CRUD and AI configuration

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
