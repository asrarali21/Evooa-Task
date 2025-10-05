# Personal Expense Tracker

Modern full-stack expense tracker built with React (Vite + Tailwind CSS) and Express. CRUD over a JSON file for persistence.

## Features
- Add, edit, delete expenses with validation
- Filter by category, search by note, date range filter
- Total calculation with INR formatting
- CSV export of filtered list
- Tailwind-styled responsive UI
- Dev proxy: client calls `/api` directly

## Tech Stack
- Client: React 19, Vite 7, Tailwind CSS 4
- Server: Express 4, CORS

## Prerequisites
- Node.js 18+ and npm

## Local Development
1. Install deps
   - Client: `cd client && npm install`
   - Server: `cd server && npm install`
2. Start backend
   - `cd server && npm start` (http://localhost:5000)
3. Start frontend
   - `cd client && npm run dev` (http://localhost:5173)

The client is configured with a Vite proxy so `/api` routes are forwarded to `http://localhost:5000` in development.

## Build (Production)
- Build client: `cd client && npm run build` (output in `client/dist`)
- Serve server: `cd server && npm start`
- In production, host the built client behind the same origin and reverse proxy `/api` to the Express server, or serve the client via a static host and expose the API separately.

## Project Structure
```
client/      # React app (Vite + Tailwind)
server/      # Express API server
```

## Notes
- On first run, the server ensures `server/data/expenses.json` exists.
- If the client cannot fetch, ensure the server is running.

## Scripts
- Client: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`
- Server: `npm start`, `npm run dev`

## Troubleshooting
- Vite JSX errors: ensure components use `.jsx` extension. This repo already uses `.jsx` with `.js` shims.
- Port conflicts: stop existing processes on 5173/5000 or change ports.
