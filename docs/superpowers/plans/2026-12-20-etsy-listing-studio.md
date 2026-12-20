# Etsy Listing Studio Implementation Plan

> For agentic workers: executed natively in this session (user said "keep doing"); steps use checkbox syntax.

Goal: one artifact page that turns item photos into a prepared Etsy photo set and a full, honest listing with styling ideas.
Architecture: single file etsy-listing-studio/index.html, plain JS. Photo prep in canvas (pure functions in a testable block). Claude via sample.json with images. Library via db at data/users/<id>/listings. Downloads via downloads capability with fallback.
Tech Stack: HTML, CSS, vanilla JS, Claude artifact capabilities (sample images, downloads, db, user). Node test runner for pure helpers.
Spec: docs/superpowers/specs/2026-12-20-etsy-listing-studio-design.md

## Global Constraints
Output frame 2000 x 1500 (4:3), JPEG quality 0.9.
Title at most 140 characters; exactly 13 tags, each at most 20 characters.
Estimates (era, origin, age, story) must be labelled as estimates in the copy.
No photos in db; listing text only.

## Review Focus
Very tall or very wide photo: whole item fits inside the 4:3 frame with margin, never cropped off.
Claude returns more than 13 tags or a title over 140: page trims before display.
Viewer declines Claude or capability is null: photo prep still works, listing button explains why.
Signed out or db null: library hidden, generation still works.
User-entered measurements override Claude estimates.

### Task 1: Pure helpers with tests
Files: etsy-listing-studio/lib.js (also inlined into index.html), etsy-listing-studio/lib.test.mjs
Produces: fitRect(srcW,srcH,dstW,dstH,margin) -> {x,y,w,h}; autoLevels(histogramLuma) -> {gain,offset}; cleanListing(obj) -> obj (title trimmed to 140 at a word boundary, tags deduped, lowercased, cut to 20 chars, max 13); cmToIn(cm) -> number rounded 1 dp.
- [ ] Tests: fitRect(1000,3000,2000,1500,0.08) height equals 1500*(1-0.16) and is centred; cleanListing with 20 tags returns 13; title of 200 chars returns at most 140.
- [ ] Run node --test, see failures, implement, pass, commit.

### Task 2: Page
Files: etsy-listing-studio/index.html
- [ ] Upload, facts form, photo prep preview, generate, result sections with copy buttons, library.
- [ ] Load in Playwright with window.claude absent: page renders, photo prep works on a sample image, no console errors.
- [ ] Commit, publish, declare capabilities {sample:{images:true}, downloads:true, db:{}, user:{}}.
