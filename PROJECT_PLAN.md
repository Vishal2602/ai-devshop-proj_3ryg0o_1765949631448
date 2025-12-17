# PDF Tarot Reading App - Project Plan

## Project Overview

A web application that transforms any PDF into a shareable document with a tarot-style "reading." Users upload a PDF, the app analyzes its content, generates a three-card tarot reading (Past, Present, Future), assigns a fun aura label, and creates a new first page with the reading before returning the merged PDF.

**Core Value Proposition:** Makes boring documents instantly shareable while providing a playful "risks and next steps" summary through the Future card.

---

## Features to Build

### 1. PDF Upload
- Drag-and-drop upload zone using react-dropzone
- Instant visual feedback and animated progress indicator
- Client-side file validation (PDF only)

### 2. PDF Analysis
- Extract title and top keywords from uploaded PDF
- Use pdf-parse to grab text from first few pages
- Simple keyword extraction (TF-IDF or RAKE approach)
- Generate three tarot cards with interpretations
- Assign an aura label (e.g., "Focus Goblin", "Deadline Phantom", "Meeting Magnet")

### 3. Tarot Card Reading Display
- Three-card layout: Past, Present, Future
- Animated card reveal with flip animation
- Each card shows name and meaning interpretation
- Aura badge display
- Playful summary text

### 4. Cover Page Generation
- Create new first page sized to match original PDF
- Tarot layout with vector shapes and text
- Include certification stamp (e.g., "Certified Chaotic Neutral")
- Optional: QR code linking back to web app

### 5. PDF Export
- Merge generated cover page with original PDF
- Download merged PDF file
- Animated loading state and success feedback

### 6. UI Polish
- Framer Motion animations throughout
- Card entrance: fade + y slide (240ms, easeOut)
- Card flip: rotateY with perspective (500-650ms spring)
- Hover micro-interactions: 1.02 scale, shadow ramp (120ms)
- Progress bar with gradient animation
- Success state with confetti/stamp animation
- Page transitions with AnimatePresence

---

## Milestones

### Milestone 1: Project Setup & Basic Upload
- Initialize Vite + React frontend
- Initialize Node + Express backend
- Configure multer for file uploads
- Implement basic drag-and-drop upload with react-dropzone
- Establish folder structure per client spec

**Deliverable:** User can upload a PDF and see upload confirmation

### Milestone 2: PDF Analysis Backend
- Implement pdf-parse text extraction
- Build keyword extraction logic
- Create tarot card generation rules/logic
- Define aura assignment rules
- Build POST /api/analyze endpoint with Zod validation

**Deliverable:** API returns title, keywords, aura, and three cards from uploaded PDF

### Milestone 3: Reading Display Frontend
- Build UploadView component
- Build ReadingView component with three-card layout
- Implement card flip animations with Framer Motion
- Display aura badge and interpretations
- Wire frontend to /api/analyze endpoint

**Deliverable:** User sees animated tarot reading after upload

### Milestone 4: PDF Render & Export
- Build cover page generator using pdf-lib
- Implement tarot layout with vector shapes and text
- Add certification stamp
- Merge cover page with original PDF
- Build POST /api/render endpoint
- Implement ExportButton component with loading states

**Deliverable:** User can export merged PDF with tarot cover page

### Milestone 5: Polish & Optimization
- Refine all animations (timing, easing)
- Add page transitions with AnimatePresence
- Implement layoutId animations for card spread
- Add PreviewStrip component (optional thumbnails)
- Ensure stateless operation (temp file cleanup)
- Error handling and edge cases

**Deliverable:** Polished, production-ready application

---

## Success Criteria

1. **Functional Upload:** Users can drag-and-drop any PDF file and receive visual confirmation
2. **Accurate Analysis:** API extracts meaningful title/keywords and generates contextually relevant tarot cards
3. **Engaging Animations:** Card flip reveals feel smooth and delightful (target 60fps)
4. **Valid Export:** Merged PDF opens correctly in all major PDF readers with cover page as page 1
5. **Stateless Operation:** No files persist on server after request completion
6. **Clean UX Flow:** User can complete full flow (upload → view reading → export) in under 30 seconds
7. **Mobile Responsive:** UI works on both desktop and mobile browsers

---

## Technical Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Frontend Framework | React + Vite | Client specified, fast build times |
| Animation Library | Framer Motion | Client specified, rich animation API |
| PDF Text Extraction | pdf-parse | Lightweight, works server-side |
| PDF Generation | pdf-lib | Pure JS, no native dependencies |
| Upload Handling | multer | Standard Express file upload middleware |
| Validation | Zod | Type-safe request validation |
| State Management | React useState/useContext | Simple app, no need for Redux |

---

## Out of Scope

- User accounts or authentication
- PDF storage or history
- LLM integration for card generation (rules-based MVP)
- Multiple file upload
- Non-PDF file types
