# API Hitter (AH)

API Hitter is a professional REST API testing client built with React + TypeScript + Vite.
It is designed for quick endpoint exploration with strong request controls, clear response metadata, and polished UI/UX for real-world demo and portfolio use.

## Why This Project Stands Out

- Supports full request workflow: `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`
- Method-aware validation for body handling:
  - `PUT` and `PATCH` require valid JSON payloads
  - `DELETE` includes explicit destructive-action confirmation
- Smart body building from key-value rows
- Auth support: Bearer Token and Basic Auth
- Request history with local persistence
- Response diagnostics:
  - HTTP status and status text
  - duration in milliseconds
  - payload size in bytes
  - response headers preview
- Handles empty-body responses cleanly (for `204 No Content` style endpoints)
- Custom AH branding (logo + favicon)

## Tech Stack

- React 19
- TypeScript
- Vite
- Material UI (MUI) with custom IBM Plex design system theme

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown in terminal.

## Production Build

```bash
npm run build
npm run preview
```

Build output is generated in `dist/` and can be deployed to services like Vercel, Netlify, or GitHub Pages.


## Important Note for Public APIs

Browsers enforce CORS. If an API blocks browser-origin requests, the app will show request errors even if the endpoint works in tools like Postman.
