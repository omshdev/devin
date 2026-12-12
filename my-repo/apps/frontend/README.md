# Devin frontend

A Devin-inspired AI software engineer frontend built with Bun, React, TypeScript, Vite, Tailwind CSS, and Supabase Auth.

## Run locally

```bash
bun install
cp .env.example .env
# Fill in the Supabase URL and publishable/anon key
bun run dev
```

Open http://localhost:5173.

## Build

```bash
bun run build
bun run preview
```

## Supabase setup

1. In Supabase, open **Authentication → URL Configuration**.
2. Set Site URL to `http://localhost:5173`.
3. Add `http://localhost:5173/**` to Redirect URLs.
4. Under **Authentication → Providers**, enable GitHub and Google.
5. For each provider, use the Supabase callback URL shown on its provider settings page as the OAuth app's redirect/callback URL.
6. Add the provider Client ID and newly rotated Client Secret in Supabase. Do not put OAuth client secrets in this frontend project.
7. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`, then restart Vite.

The frontend supports the Supabase publishable key in `VITE_SUPABASE_ANON_KEY`; this is the browser-safe key. Never use a service-role key in a browser app.

## Backend integration

Set `VITE_API_BASE_URL` to your backend URL. The dashboard currently uses a local demo session list and composer UI. Connect your agent API in `src/lib/api.ts`; keep secrets, repository operations, and privileged GitHub actions on the server.
