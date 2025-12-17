# Technical Architecture - PDF Tarot Reader

## Overview

A stateless web application that generates satirical tarot-style readings for uploaded PDFs and prepends a decorated cover page. Two API endpoints, zero persistence, everything in memory.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Vite + React)                    │
├─────────────────────────────────────────────────────────────────┤
│  UploadView ──► ReadingView ──► ExportButton                    │
│      │              │                │                          │
│  react-dropzone  Framer Motion    Download blob                 │
│                  card animations                                 │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API (Node + Express)                        │
├─────────────────────────────────────────────────────────────────┤
│  POST /api/analyze          POST /api/render                     │
│  ├─ multer (memory)         ├─ multer (memory)                  │
│  ├─ zod validation          ├─ zod validation                   │
│  ├─ pdf-parse (extract)     ├─ pdf-lib (create cover)           │
│  ├─ keyword extraction      ├─ pdf-lib (merge pages)            │
│  └─ card generation         └─ return application/pdf           │
└─────────────────────────────────────────────────────────────────┘
```

## Tech Stack

### Frontend
| Concern | Library | Why |
|---------|---------|-----|
| Build | Vite | Fast, zero-config |
| UI | React 18 | Familiarity, ecosystem |
| Animation | Framer Motion | Best-in-class for what we need |
| Upload | react-dropzone | Battle-tested, accessible |
| Preview | pdfjs-dist | Only option for client-side PDF rendering |
| HTTP | fetch | No axios bloat for 2 endpoints |

### Backend
| Concern | Library | Why |
|---------|---------|-----|
| Server | Express | Simple, we're not doing anything fancy |
| Upload | multer | Memory storage, no disk writes |
| Validation | zod | Type-safe, good errors |
| PDF read | pdf-parse | Extracts text, minimal deps |
| PDF write | pdf-lib | Pure JS, no native bindings |

## API Design

### POST /api/analyze

**Input:** `multipart/form-data` with PDF file (max 10MB)

**Output:**
```json
{
  "title": "Q3 Budget Proposal",
  "keywords": ["budget", "forecast", "revenue"],
  "aura": "Deadline Phantom",
  "cards": [
    { "position": "past", "name": "The Overdue Invoice", "meaning": "This document was born from procrastination..." },
    { "position": "present", "name": "The Endless Table", "meaning": "It desperately seeks approval..." },
    { "position": "future", "name": "The Reply All", "meaning": "Someone will forward this to the wrong person..." }
  ]
}
```

**Processing:**
1. Extract first 3000 chars via pdf-parse
2. Run keyword extraction (RAKE algorithm, ~50 lines)
3. Generate cards from weighted random pool + keywords
4. Assign aura based on keyword categories
5. Return JSON, discard PDF buffer

### POST /api/render

**Input:** `multipart/form-data` with:
- PDF file
- `analysis` JSON string (the response from /analyze)

**Output:** `application/pdf` binary

**Processing:**
1. Validate analysis JSON with zod
2. Load original PDF with pdf-lib
3. Create cover page matching first page dimensions
4. Draw tarot card layout (vector rectangles, embedded fonts)
5. Add aura badge and certification stamp
6. Prepend cover page to original
7. Return merged PDF, discard all buffers

## Folder Structure

```
/
├── client/
│   ├── src/
│   │   ├── views/
│   │   │   ├── UploadView.jsx
│   │   │   └── ReadingView.jsx
│   │   ├── components/
│   │   │   ├── TarotCard.jsx
│   │   │   ├── AuraBadge.jsx
│   │   │   ├── ExportButton.jsx
│   │   │   └── PreviewStrip.jsx
│   │   ├── lib/
│   │   │   └── animations.js
│   │   ├── api/
│   │   │   └── client.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── analyze.js
│   │   │   └── render.js
│   │   ├── services/
│   │   │   ├── pdfExtractor.js
│   │   │   ├── keywordExtractor.js
│   │   │   ├── cardGenerator.js
│   │   │   └── coverRenderer.js
│   │   ├── validation/
│   │   │   └── schemas.js
│   │   └── index.js
│   └── package.json
│
└── package.json (workspace root)
```

## Key Design Decisions

### 1. Stateless Everything
No database. No file storage. PDFs live only in memory during request lifecycle. This simplifies deployment (single container) and eliminates cleanup jobs.

### 2. Two Endpoints, Not One
Separating analyze and render lets users preview the reading before committing to export. Also keeps response times snappy (~500ms for analyze vs ~2s for render).

### 3. No LLM for MVP
Card text comes from a curated pool of ~30 cards per position. Keywords influence selection. LLM integration is a post-MVP upgrade path if the canned text gets stale.

### 4. Memory Limits
- Max file size: 10MB (multer config)
- Max pages parsed: 5 (pdf-parse config)
- Max concurrent requests: handled by Node event loop, no explicit queue

### 5. Font Embedding
pdf-lib requires explicit font embedding. We'll bundle one decorative font (for card names) and one readable font (for meanings). Both need to be subset to keep PDF size reasonable.

## Animation Architecture

Framer Motion with consistent tokens:

```javascript
// lib/animations.js
export const timing = {
  fast: 0.12,
  normal: 0.24,
  slow: 0.5,
};

export const easing = {
  smooth: [0.4, 0, 0.2, 1],
  bounce: [0.68, -0.55, 0.27, 1.55],
};

export const cardFlip = {
  initial: { rotateY: 180, opacity: 0 },
  animate: { rotateY: 0, opacity: 1 },
  transition: { duration: 0.6, type: "spring", stiffness: 100 },
};
```

AnimatePresence wraps view transitions. layoutId on cards enables shared element transitions from stacked to spread.

## Error Handling

| Error | HTTP Status | Client Behavior |
|-------|-------------|-----------------|
| Invalid file type | 400 | Show inline error, keep dropzone active |
| File too large | 413 | Show inline error with size limit |
| PDF parsing failed | 422 | Show fallback reading ("The Corrupted Scroll") |
| Render failed | 500 | Show retry button, log server-side |

## Security Considerations

1. **File validation:** Check magic bytes, not just extension
2. **Memory limits:** multer's 10MB cap prevents DoS
3. **No execution:** pdf-parse only reads, never executes embedded JS
4. **CORS:** Whitelist only the frontend origin in production
5. **Rate limiting:** Basic express-rate-limit, 10 requests/minute/IP

## Development Workflow

```bash
# Root
npm install        # installs both client and server

# Dev mode
npm run dev        # concurrently runs vite + nodemon

# Production
npm run build      # builds client to client/dist
npm start          # serves client/dist + API from single Express
```

## Deployment

Single container, single process:
- Express serves static files from `client/dist`
- API routes under `/api`
- No CDN needed for MVP
- Target: Railway, Render, or Fly.io

## What I'm NOT Building

- User accounts
- PDF storage
- Analytics
- Multiple export formats
- Mobile-specific UI (responsive is fine)
- Accessibility beyond basic semantics (post-MVP)

---

*This architecture is intentionally minimal. The brief is fun, but the technical problem is simple. Ship fast, iterate if it gets traction.*
