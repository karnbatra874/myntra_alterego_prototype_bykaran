# Myntra AlterEgo

Hackathon prototype: AI-powered outfit builder on top of Myntra-style commerce flows.

## Project structure

```
myntra-alterego/
├── backend/          # Node.js + Express (TypeScript) — mock API
│   └── src/
│       ├── controllers/
│       ├── routes/
│       ├── data/
│       └── server.ts
└── frontend/         # React + TypeScript + Vite
    └── src/
        ├── components/
        ├── pages/
        ├── hooks/
        └── data/
```

## Quick start

**Frontend** (port 5173):

```bash
cd frontend
npm install
npm run dev
```

**Backend** (port 3001):

```bash
cd backend
npm install
npm run dev
```

From the repo root you can also run `npm run dev:frontend` or `npm run dev:backend`.

## API endpoints (mock)

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Health check |
| `POST` | `/analyze-selfie` | Facial / body shape analysis |
| `POST` | `/extract-style` | Style preferences from selfie / IG / Pinterest |
| `GET` | `/generate-lookbook` | AI outfit combinations |
| `GET` | `/recommend-products` | Myntra product recommendations |

### Examples

```bash
curl -X POST http://localhost:3001/analyze-selfie \
  -H "Content-Type: application/json" \
  -d '{"source":"selfie","imageBase64":"..."}'

curl -X POST http://localhost:3001/extract-style \
  -H "Content-Type: application/json" \
  -d '{"source":"instagram","vibeId":"ap-dhillon"}'

curl "http://localhost:3001/generate-lookbook?eventId=college-farewell&vibeId=ap-dhillon&budget=5000"

curl "http://localhost:3001/recommend-products?lookbookId=lookbook_mock_farewell_001&inLookbookOnly=true"
```

## Frontend routes

| Path | Screen |
|------|--------|
| `/myntra` | Current Myntra (problem) |
| `/input` | AlterEgo input |
| `/loading` | AI processing |
| `/lookbook` | Lookbook |
| `/cart` | Cart |

## Positioning

Core feature: **AI Generated Lookbook** (not celebrity matching).

Flow: Selfie + Pinterest board + event invitation + budget -> generated lookbook -> product shortlist.
