# Test Plan: PDF Tarot Reader

**QA Engineer:** Quinn
**Date:** 2025-12-17
**Status:** BLOCKED - Implementation Required Before Testing

---

## Executive Summary

This test plan is designed for a **severely incomplete application**. Most tests cannot be executed until the implementation catches up. The plan documents what MUST be tested once features exist, and what CAN be tested now.

**Current Reality:** The app shows a Vite counter demo. There is no backend. There are no functional features.

---

## Test Coverage Matrix

### What CAN Be Tested Now

| Component | Status | Review Issue Caught |
|-----------|--------|---------------------|
| Design system CSS (index.css) | TESTABLE | Issue #3 (partially) |
| Animation tokens (animations.js) | TESTABLE | None (marked good) |
| CSS variables (variables.css) | TESTABLE | Issue #3 - wrong location |
| Client build configuration | TESTABLE | Issue #5 - unused deps |

### What CANNOT Be Tested (Missing Implementation)

| Feature | Blocks | Review Issue |
|---------|--------|--------------|
| PDF Upload | Issue #1, #4 | App.jsx is Vite template |
| PDF Analysis | Issue #2 | No server exists |
| Tarot Card Display | Issue #1, #4 | No components |
| PDF Export | Issue #2 | No render endpoint |
| Full E2E Flow | All issues | Nothing works |

---

## Test Categories

### 1. SMOKE TESTS (Run First)

**ST-001: Application Loads**
- Navigate to http://localhost:5173
- EXPECTED: Application renders without console errors
- CURRENT STATUS: FAILS - Shows Vite counter demo instead of app
- CATCHES: Review Issue #1 (App.jsx is default template)

**ST-002: Server Responds**
- Make GET request to http://localhost:3000/api/health
- EXPECTED: Returns 200 OK
- CURRENT STATUS: FAILS - No server directory exists
- CATCHES: Review Issue #2 (Missing Server)

**ST-003: CSS Design System Loads**
- Inspect body element styles
- EXPECTED: Background is #0a0a0f (--color-void), font is Inter
- CURRENT STATUS: PASS (index.css is implemented)

---

### 2. UNIT TESTS - Frontend

#### 2.1 Animation Tokens (CAN TEST NOW)

**UT-ANI-001: Timing values exist**
```javascript
import { timing } from './lib/animations.js';
expect(timing.fast).toBe(0.12);
expect(timing.normal).toBe(0.24);
expect(timing.flip).toBe(0.6);
```

**UT-ANI-002: Easing curves are valid cubic-bezier**
```javascript
import { easing } from './lib/animations.js';
expect(easing.smooth).toHaveLength(4);
expect(easing.bounce).toHaveLength(4);
```

**UT-ANI-003: Card flip has spring physics**
```javascript
import { cardFlip } from './lib/animations.js';
expect(cardFlip.transition.type).toBe('spring');
expect(cardFlip.transition.stiffness).toBeDefined();
```

**UT-ANI-004: Confetti generates unique trajectories**
```javascript
import { confettiParticle } from './lib/animations.js';
const p1 = confettiParticle(0);
const p2 = confettiParticle(1);
expect(p1.animate.x).not.toBe(p2.animate.x); // Different trajectories
```

#### 2.2 Components (BLOCKED - Not Implemented)

**UT-CARD-001: TarotCard renders with position**
- BLOCKED: TarotCard.jsx does not exist
- CATCHES: Review Issue #4

**UT-CARD-002: TarotCard displays name and meaning**
- BLOCKED: TarotCard.jsx does not exist

**UT-BADGE-001: AuraBadge renders correct color**
- BLOCKED: AuraBadge.jsx does not exist
- CATCHES: Review Issue #4

**UT-DROP-001: Dropzone accepts PDF files**
- BLOCKED: Dropzone.jsx does not exist
- CATCHES: Review Issue #4

**UT-DROP-002: Dropzone rejects non-PDF files**
- BLOCKED: Dropzone.jsx does not exist

**UT-API-001: API client makes POST to /api/analyze**
- BLOCKED: api/client.js does not exist
- CATCHES: Review Issue #4

---

### 3. UNIT TESTS - Backend

**ALL BLOCKED - No server directory exists**
CATCHES: Review Issue #2 (Missing Server - CRITICAL)

**UT-PDF-001: pdfExtractor extracts text from PDF**
- BLOCKED: server/src/services/pdfExtractor.js does not exist

**UT-PDF-002: pdfExtractor handles corrupted PDF gracefully**
- BLOCKED

**UT-KEY-001: keywordExtractor returns top 3 keywords**
- BLOCKED: server/src/services/keywordExtractor.js does not exist

**UT-KEY-002: keywordExtractor handles empty text**
- BLOCKED

**UT-CARD-001: cardGenerator returns 3 cards**
- BLOCKED: server/src/services/cardGenerator.js does not exist

**UT-CARD-002: cardGenerator assigns past/present/future positions**
- BLOCKED

**UT-CARD-003: cardGenerator influences selection by keywords**
- BLOCKED

**UT-AURA-001: Aura assignment based on keyword categories**
- BLOCKED

**UT-RENDER-001: coverRenderer creates valid PDF**
- BLOCKED: server/src/services/coverRenderer.js does not exist

**UT-VAL-001: Zod schema validates analysis JSON**
- BLOCKED: server/src/validation/schemas.js does not exist

---

### 4. INTEGRATION TESTS

**IT-001: Upload flow to reading display**
- Upload PDF via dropzone
- EXPECTED: Reading view displays with 3 cards
- BLOCKED: No upload view, no reading view, no API
- CATCHES: Issues #1, #2, #4

**IT-002: Analysis to render flow**
- Complete reading, click export
- EXPECTED: Downloads merged PDF with cover page
- BLOCKED: No export button, no render endpoint
- CATCHES: Issues #2, #4

**IT-003: API validation rejects invalid files**
- POST non-PDF to /api/analyze
- EXPECTED: Returns 400 with error message
- BLOCKED: No server

**IT-004: Large file rejection**
- POST 15MB PDF to /api/analyze
- EXPECTED: Returns 413 (file too large)
- BLOCKED: No server

---

### 5. END-TO-END TESTS

**E2E-001: Happy Path - Full Flow**
```
1. Open application
2. Drag PDF into dropzone
3. Wait for analysis
4. View 3 tarot cards with animations
5. See aura badge
6. Click export button
7. Verify downloaded PDF has cover page prepended
```
- STATUS: COMPLETELY BLOCKED
- CATCHES: ALL review issues

**E2E-002: File Rejection Flow**
```
1. Drag .txt file into dropzone
2. Expect error message
3. Dropzone remains active for retry
```
- BLOCKED

**E2E-003: Error Recovery**
```
1. Upload valid PDF
2. Simulate network failure on /api/analyze
3. Expect error message with retry option
4. Retry succeeds
```
- BLOCKED

---

### 6. ACCESSIBILITY TESTS

**A11Y-001: Keyboard navigation**
- Tab through all interactive elements
- BLOCKED: No interactive elements exist beyond counter button

**A11Y-002: Reduced motion respected**
- Enable prefers-reduced-motion
- EXPECTED: Animations disabled or minimal
- TESTABLE: CSS supports this (index.css line 168-174)

**A11Y-003: Focus states visible**
- Tab to interactive elements
- EXPECTED: 2px amethyst outline visible
- TESTABLE: CSS defines focus-visible (index.css line 147-150)

**A11Y-004: Screen reader labels**
- BLOCKED: No ARIA labels on non-existent components

---

### 7. EDGE CASES & MALICIOUS INPUT

These are the fun ones! Ready to break things once features exist.

**EDGE-001: Empty PDF**
- Upload PDF with 0 pages
- EXPECTED: Graceful fallback reading ("The Blank Scroll")
- BLOCKED

**EDGE-002: PDF with no extractable text (scanned image)**
- EXPECTED: Fallback reading, not crash
- BLOCKED

**EDGE-003: PDF with JavaScript embedded**
- EXPECTED: pdf-parse ignores JS, no execution
- BLOCKED

**EDGE-004: Unicode chaos in PDF**
- Upload PDF with emojis, RTL text, zalgo text
- EXPECTED: Keywords extracted correctly or graceful fallback
- BLOCKED

**EDGE-005: Concurrent uploads**
- Upload 10 PDFs simultaneously
- EXPECTED: All succeed or fail gracefully, no memory leak
- BLOCKED

**EDGE-006: Malformed analysis JSON to /api/render**
- POST garbage JSON to render endpoint
- EXPECTED: Zod validation returns 400
- BLOCKED

**EDGE-007: File extension spoofing**
- Rename .exe to .pdf, attempt upload
- EXPECTED: Magic byte validation rejects
- BLOCKED

---

### 8. VISUAL REGRESSION TESTS

**VR-001: Design system colors match DESIGN.md**
- TESTABLE NOW
- Check --color-void is #0a0a0f
- Check --color-amethyst is #9d4edd
- Check --color-gold is #ffd700

**VR-002: Typography fonts loaded**
- TESTABLE NOW
- Verify Cinzel and Inter fonts load from Google Fonts

**VR-003: Card flip animation visual**
- BLOCKED: No TarotCard component

**VR-004: Responsive layout breakpoints**
- PARTIALLY TESTABLE: CSS breakpoints exist but no components to test

---

### 9. PERFORMANCE TESTS

**PERF-001: Analysis endpoint < 500ms**
- BLOCKED: No endpoint
- Per ARCHITECTURE.md spec

**PERF-002: Render endpoint < 2s**
- BLOCKED: No endpoint
- Per ARCHITECTURE.md spec

**PERF-003: Client bundle < 500KB gzipped**
- TESTABLE NOW
- Run `npm run build` and check output size

**PERF-004: Memory stability under load**
- BLOCKED: No server to stress test

---

## CSS/Design System Tests (EXECUTABLE NOW)

### CSS-001: Variables.css Location
```bash
# TEST: Check if variables.css is in wrong location
test -f src/styles/variables.css && echo "FAIL: File in wrong location"
test -f client/src/styles/variables.css || echo "FAIL: File missing from client"
```
- CATCHES: Review Issue #3 (Misplaced CSS)

### CSS-002: Unused Dependencies
```bash
# TEST: Check for unused imports in App.jsx
grep -c "framer-motion" client/src/App.jsx  # Should be > 0
grep -c "react-dropzone" client/src/App.jsx  # Should be > 0
```
- EXPECTED: Both return 0 (confirms unused)
- CATCHES: Review Issue #5 (Unused Dependencies)

### CSS-003: Design Token Consistency
```javascript
// Check index.css matches variables.css values
const indexVoid = '#0a0a0f';  // from index.css
const varsVoid = '#0a0a0f';   // from variables.css (if moved)
expect(indexVoid).toBe(varsVoid);
```

---

## Test Execution Priority

Once implementation exists, run tests in this order:

1. **P0 - Blockers** (Must pass before any other testing)
   - ST-001: App loads (not Vite demo)
   - ST-002: Server responds

2. **P1 - Critical Path**
   - E2E-001: Happy path works end-to-end
   - IT-001: Upload to reading flow
   - IT-002: Analysis to render flow

3. **P2 - Input Validation**
   - IT-003, IT-004: File validation
   - EDGE-007: File spoofing
   - All Zod validation tests

4. **P3 - Resilience**
   - EDGE-001 through EDGE-006
   - E2E-003: Error recovery

5. **P4 - Polish**
   - All A11Y tests
   - All VR tests
   - Performance tests

---

## Issue-to-Test Mapping

| Review Issue | Tests That Would Catch It |
|--------------|--------------------------|
| #1: App.jsx is Vite template | ST-001, E2E-001, all UI tests |
| #2: Missing Server (CRITICAL) | ST-002, all IT-* tests, all backend UT-* |
| #3: Misplaced CSS | CSS-001 |
| #4: No Component Structure | UT-CARD-*, UT-BADGE-*, UT-DROP-*, IT-001 |
| #5: Unused Dependencies | CSS-002, bundle analysis |

---

## Recommendations

### Immediate Actions
1. **Do not attempt E2E or integration testing** - waste of time with current state
2. **Run CSS/Design system tests** - these can validate the good work that exists
3. **Set up test framework** - Jest + React Testing Library for when components exist

### When Implementation Arrives
1. Start with smoke tests (ST-001, ST-002)
2. If those pass, run happy path E2E
3. Then systematically hit edge cases
4. I will gleefully attempt to break everything with EDGE-001 through EDGE-007

### Test Environment Requirements
- Node.js 18+
- Chrome/Chromium for E2E (Playwright recommended)
- Sample PDFs: valid, empty, corrupted, huge, unicode-heavy
- Network throttling for error simulation

---

## Verdict

**Cannot meaningfully test a non-functional application.**

The design system work (animations.js, index.css) is solid and can be unit tested. Everything else requires actual implementation first.

When the codebase reaches a state where it can:
1. Load without showing Vite demo
2. Accept a PDF upload
3. Return any response from an API

...then we can begin real testing. Until then, this plan waits.

---

*Test plan complete. Ready to break things as soon as there are things to break.*
