# CLAUDE.md - Thane Literature Festival aka TLF

## Development Commands
- Start Local Dev Server: `npm run dev`
- Build Project: `npm run build` (then `npm run start` to serve the production build)
- Type Check: `npm run typecheck` (runs `next typegen` first — route types like `LayoutProps` are generated)
- Lint & Format: `npm run lint` / `npm run format` / `npm run format:check`
- Validate Content: `npm run content:check` — parses every speaker/schedule file, fails on schema errors, unknown speaker slugs or missing photos, and lists placeholders still to fill
- After replacing an image in `public/` under the same filename, delete `.next/cache/images` so the local server picks it up

## Content Reference
Content reference is available in 'ContentReference' folder and has README.md for explanation.
- Festival dates: 4th, 5th and 6th December 2026 (Fri–Sun) — always written this way (`SITE.datesLabel`). Venue: Dr. Kashinath Ghanekar Auditorium, Thane (`SITE.venue`; as on the festival posters — literary sessions are in its Mini Auditorium, 3rd floor). Entry free, prior registration required.
- `Program All.xlsx` is the finalised programme (5 Nov 2026; updated 6, 9, 12, 13 and 14 Nov — earlier copies in `deprecated/`). Change requests arrive as documents in `ContentReference/RequestedChanges/` and the source for `src/content/schedule/`; the older `Program Schedule.xlsx` is in `ContentReference/deprecated/`. The markdown files are the source of truth and are edited directly.
- `ContentReference/Featured Books/` (numbered book-cover images) — use not yet decided; ignore for now.
- Bios must come from verified sources only — leave them empty rather than guess.

## Content Architecture (Static Markdown)
Native Next.js server utilities — no Contentlayer. `src/lib/markdown.ts` reads `src/content/**/*.md` synchronously (so pages prerender statically under Cache Components), parses frontmatter with `gray-matter`, validates it with `zod`, and renders bodies with `marked`.
- **Speaker Data Path:** `src/content/speakers/<slug>.md` — photos in `public/images/speakers/<slug>.jpg`
- **Schedule Data Path:** `src/content/schedule/<slug>.md` — talks are `en-NN-…`, `mr-NN-…`, `hi-NN-…`; other programme items (readings, performances, breaks, ceremonies) are `interlude-dN-NN-…`
- Files starting with `_` are ignored; each folder has a documented `_template.md`.
- `<!-- … -->` comments in a body are stripped — use them for placeholders ("Bio TBD") so they never render.
- A bad field, an unknown speaker slug in a session, or a `photo` path missing from `/public` fails the build with the file named.
- Other site data (not markdown):
  - `src/lib/site.ts` — dates, venue, `spaces` inside the venue, registration URL, email, social links, organiser & sponsor logos, `NAV_LINKS`. `venue` and `registrationUrl` are `null` until announced; the UI shows placeholders until they are set.
  - `src/lib/team.ts` — About page team credits (carried over from the previous edition).
  - `src/lib/competitions.ts` — competition details transcribed from the posters in `public/images/competitions/`. Keep both in sync.
  - `src/lib/languages.ts` — language constants/helpers shared with client components (must not import `node:fs`).

### Markdown Frontmatter (actual schemas — see `_template.md` in each folder)

#### 1. Speaker Schema (`/speakers/slug.md`)
```yaml
---
name: "Girish Kuber"            # required — Latin spelling, used for sorting/alt text
nameNative: "गिरीश कुबेर"         # optional — Devanagari name
designation: "Secretary, …"      # optional — description shown on cards (from Program All.xlsx / requests; Marathi text stays in Marathi and is rendered upright with lang="mr")
language: ["marathi"]            # required — one or more of: marathi, hindi, english
genre: "Journalism"              # optional
photo: "/images/speakers/girish-kuber.jpg"  # optional — must exist in /public; monogram shown if absent
order: 1                         # optional — lineup position by importance (1 = first); unranked follow
featured: false                  # optional, default false — featured speakers sort first among the unranked
performer: false                 # optional — true lists them under Performers (and All voices), not Authors
books: []                        # optional — most recent first; first is shown as "Latest"
sources: []                      # optional — URLs the bio was verified against (not rendered)
---
Biography in markdown (empty until verified).
```

#### 2. Schedule Session Schema (`/schedule/slug.md`)
```yaml
---
kind: "session"                  # optional — session (talk, default), reading, performance, break, ceremony, tba (empty slot)
title: "स्नेहचित्रे : …"          # required — may be Devanagari
day: 1                           # optional until finalised — 1, 2 or 3
timeStart: "11:00 AM"            # optional — 12-hour format
timeEnd: "12:15 PM"              # optional — requires timeStart
venue: "Stage name"              # optional, free text — stage names not yet decided
primaryLanguage: "marathi"       # required for talks — marathi, hindi, english, hinglish, multilingual
speakers: ["girish-kuber"]       # guests; slugs of speaker files — a talk needs at least one
panelists: []                    # optional — co-panelists; not used: since 30 Nov every guest except the moderator is listed under speakers
moderators: ["arun-shevate"]     # optional
moderatorTBA: false              # optional — true shows "moderator to be announced" (sheet says YTD)
moderatorLabel: "संवादक"           # optional — replaces "Moderator" / "in conversation with" (used for Swanand Kirkire's Hindi session)
award: "…"                       # optional — award presented in the session, shown highlighted on the card and in the dialog (AwardLine.tsx)
highlight: "…"                   # optional — another highlight (e.g. book launch), same style with a book icon
---
Session summary in markdown.
```
Non-talk items need only `kind`, `title`, `day` and times; their body is shown inline. `isTalk()` / `KIND_LABEL` / `formatTimeRange()` live in `src/lib/programme.ts` (safe for client components). Sessions with no `day` appear under a "To be scheduled" tab. A speaker who appears only in `moderators` is flagged `moderatorOnly` by `getLineup()`.

## Tech Stack & Code Quality
- Framework: Next.js 16 (App Router, Cache Components) + TypeScript — read `node_modules/next/dist/docs/` before using Next APIs (see AGENTS.md). Notable v16 changes in use: `next/image` uses `preload` (not `priority`) and only quality 75 is allowed by default.
- Styling: Tailwind CSS v4 (Mobile-first, high contrast); theme tokens in `src/app/globals.css` `@theme`.
- Content: `gray-matter` + `zod` + `marked`. Formatting: Prettier with `prettier-plugin-tailwindcss`.
- Icons: Lucide React (UI only — v1.x has no brand icons, so social links are small-caps text) + custom SVG (`Ornament.tsx` fleuron).
- No i18n library: the site is English-only. Marathi/Hindi text is marked up with `lang="mr"` / `lang="hi"` so the Devanagari fonts and line-height apply.
- SEO & Performance: every route is statically prerendered; strict image optimisation via `next/image`; per-page `metadata`.
- Analytics: Vercel Web Analytics (`@vercel/analytics`, `<Analytics />` in `layout.tsx`; enabled on project `tlf` from 17 Nov 2026). Cookie-free, so no consent banner. Read stats with `vercel metrics vercel.analytics.page_view.count -p tlf --since 7d --group-by country` (also deviceType, osName, referrerHostname, requestPath).
- Accessibility: Semantic HTML (`<main>`, `<article>`, `<section>`), skip link, `aria-current` on the active nav link, `aria-pressed` filter buttons, WAI-ARIA tabs (arrow/Home/End keys) for the schedule, session details in a native `<dialog>` (focus trap, Escape, focus return).

## Design Identity & Aesthetic Guardrails
- **Core Vibe:** Elegant, intellectual, celebratory, and deeply rooted in Thane's historic literary culture (evoking Gadkari Rangayatan, Thane Marathi Granth Sangrahalay, Kashinath Ghanekar Natyagruha etc.).
- **Anti-AI Slop Rule:** Strictly no modern corporate tech aesthetics, generic neon blobs, or abstract 3D shapes. Lean into editorial, print-inspired design layouts that resemble literary journals, book covers, and vintage typography.
- **Look 3 (branch `look-3`, from the clean look `hero-motion`) — finalised 14 Nov 2026; all further changes go on `look-3` only:** the same editorial typography, frames, fleurons and motion, with more colour but still clean — whole sections on soft grounds (`blush` #F8E7E3, `haldi` #FAEFD4, `teal-soft` #E2EEEB; home: hero board haldi, lineup blush, schedule teal, venues haldi; About: header haldi, mission blush, history teal, team haldi), a third accent `peacock` #17595C (AA on every ground), a three-colour `tri-rule` (sindoor · gold · peacock) under the header and above the footer, and language colours shared by author-card top edges and session chips (Marathi sindoor, Hindi peacock, English/Hinglish gold). No gradients or blobs; colour stays flat and in measured places.
- **TLF logo colours (look 3):** `tlf-green` #0B3A22 and `tlf-gold` #F0D8A0 (pale — text only on tlf-green, never on paper). The hero title uses them: Thane / Festival in tlf-green (ठाणे stays sindoor red — preferred by the client), *Literature* in gold-deep, 2026 as tlf-gold on a tlf-green block; the logo sits large beside the title (260px on desktop, above the title on phones). A small TLF logo sits in line with each name on lineup cards.
- **No "Chapter I / II…" labels** above section headings.
- **Imagery:** the user supplies photos (e.g. Gadkari Rangayatan). Do not add third-party/stock photos that need on-page credits.
- **Color Palette** (Tailwind names in brackets):
  * Background Primary: `#FDFBF7` (Warm Book Paper/Off-white) [`paper`]
  * Background Secondary: `#FAF6EE` (Soft Cream/Parchment) [`parchment`]
  * Text Primary: `#1E1E1E` (Ink Black) [`ink`]; secondary text `#4A4540` [`ink-muted`]
  * Accent Primary: `#7C1C2B` (Deep Crimson / Sindoor Red) [`sindoor`]
  * Accent Secondary: `#D4AF37` (Muted Gold) [`gold`] — **decorative only** (2.0:1 on paper); use `#7A5F12` [`gold-deep`] for gold-toned text
  * Hairline rules/borders: `#E6DCCB` [`rule`]
- **Typography** (loaded via `next/font` in `layout.tsx`):
  * Headings: `Playfair Display` [`font-display`]
  * Body text (English): `Lora` [`font-serif`]
  * Marathi / Hindi script: `Noto Serif Devanagari` for text [`font-deva`], `Rozha One` for Devanagari headings and the hero [`font-deva-display`]
  * Devanagari matras: `:lang(mr)` / `:lang(hi)` get line-height 1.85 (1.5 for headings). Use `textLang()` for titles so English placeholder text in a Marathi/Hindi session keeps the Latin fonts.

## Pages & Feature Requirements

### Site-wide
- **Header** (`SiteHeader.tsx`): TLF logo + "Thane *Literature* Festival". Primary navigation (1 Dec): Lineup, Schedule, Venues, Registration, About, **More ▾** (Competitions, Galleries, In the News — `more: true` in `NAV_LINKS`; a disclosure dropdown on desktop closing on Escape/outside click/tab-away, highlighted when on one of its pages; a "More" group in the mobile menu), and **TLF-2025** — the previous edition's archived site (https://tlf2025.thanelitfest.in), opened in a new tab (`external: true` in `NAV_LINKS`). Nav spacing is tight (gap-3 at `lg`, gap-5 at `xl`, nowrap) so all eight items and the one-line site title fit from 1024px. Home sections are linked as `/#id` so links work from every page. Full menu from `lg` (1024px); hamburger menu below.
- **Footer** (`SiteFooter.tsx`): logo rows with a generous gap (gap-12, md:gap-20) — "Presented by" and "In association with" share the first row from md: "Presented by" (`SITE.organisers`: Rotary Club of Thane Hills), "In association with" (`SITE.associates`: NCPA, Page to Stage — split 25 Nov), "Generously Supported By" (`SITE.heroSupporter`: Prashant Corner in a `SupporterFrame` cartouche (gold double border, sindoor hairline, corner fleurons, haldi ground, fleuron under the label; 2 Dec), between double gold rules, centred from md — same entry as the hero), "Sponsored by" (`SITE.sponsors`: Fortress) and "Also supported by" (`SITE.supporters`: TJSB Sahakari Bank) — separate categories sharing a row from md, no "more sponsors" note (2 Dec), "Event Partners" (`SITE.partners`, was "Supported by", captioned with their role: Crossword — Book Partner, WordPinchh — Social Media Design Support, Kuvega — AV Support, India Post — Communication Partner). All logos render at the same height — crop transparent padding from logo files (the Rotary logo was cropped, and renders at 137.5% via `scale: 1.375` in `SITE.organisers`; WordPinchh uses its supplied transparent horizontal logo (`Wordpinch 4-4x.png`) at normal size, so it reads as large as NCPA), social links (Instagram, Facebook, YouTube @ThaneLitFest — the official channel with the 2025 livestreams, X, LinkedIn), contact email; a prominent TLF logo (size-24/28) sits beside the "Thane Literature Festival 2026" block.
- This is not a multi-lingual website — content is English except the Marathi and Hindi sessions themselves.

### Home page (`/`), top to bottom
1. **Editorial Hero:** text-focused title page in a double-ruled frame; "ठाणे" in Rozha One beside "Thane / *Literature* / Festival / 2026" (the year in sindoor). Meta (highlighted haldi blocks with icons and a tlf-green edge): Dates, Venue, Entry. Tagline ends "— Thane's love for literature." "Thane" is set at the same size as the other English title words. At the foot of the hero frame (28 Nov), "Generously Supported By" + the Prashant Corner logo in the same `SupporterFrame` cartouche (`SITE.heroSupporter`, transparent `prashant-corner-hero.png`) fades in once after the title. Primary CTA **"Register for Free"** opens the Google Form (`SITE.registrationUrl` = https://forms.gle/Wa9yXTfcKdbwGygT6) in a new tab.
   **Entrance motion (CSS only, `@theme` keyframes in `globals.css`):** "ठाणे" spreads in like ink (blur → sharp), "Thane" slides in as its letter-spacing closes, "Literature"/"Festival" rise in, the fleuron draws across, and on `xl` screens a cloud of larger literary keywords (कथा, Poetry, Memoir, कहानी, Essays, संवाद, नाटक, Ideas — `KeywordCloud.tsx`) pops in beside the tagline and then keeps swaying gently; because that sway is continuous there is a small pause/play button in the frame's top-right corner (WCAG 2.2.2). Everything else plays once; all animations use `motion-safe:` so reduced-motion users get the final state instantly. Keep any new motion finite and calm.
2. **"Tridhara" Lineup Grid:** reads `getLineup()` — **only speakers with a photo appear** (others join once their photo is added; filter counts follow); cards show name and description only, **no language tags**. Lineup is, ordered by importance (`order` in speaker frontmatter — Dr Vinay Sahasrabuddhe, Shanta Gokhale, Swanand Kirkire, Devdutt Pattanaik, … as requested 9 Nov), then unranked authors, then unranked moderators. Since 15 Nov every speaker has an explicit `order` (the full lineup is frozen); give new speakers an `order` to place them. Sepia/monochrome portraits that colour up on hover (desktop) or, on touch screens, while the card sits in the middle of the screen (`ColourOnFocus.tsx` marks `[data-colour-on-focus]` elements with `data-in-focus`), latest book and bio snippet when present. Filters: **Authors** (default — guests & panelists), मराठी / हिंदी / English (authors only), **Moderators** (moderator-only speakers), **Performers** (`performer: true` — Siddharth Deshpande and Dipti Bhagwat, रणांगण; from 25 Nov also the Abhiwachan readers Yamini Kundetkar, Apoorva Vaidya, Kalita Subramanian (English) and Shrirang Date, Sucheta Rege, Sayali Desai (Hindi & Marathi), not yet linked to sessions, so their cards don't open a dialog), **All voices** (everyone, tagged "Moderator" / "Performer" where relevant, in the same importance order). All cards visible — no "show more". Every card is clickable (photo, name, anywhere on the card — a stretched button on the name): it opens that speaker's session in the same details dialog as the schedule (`LineupGrid` gets `sessions`; earliest session if more than one).
2a. **"Ek Chitthi, Dil Se…"** (`EkChitthiSection.tsx`, `#ek-chitthi`, added 1 Dec): letters-to-authors initiative with India Post — an India Post letterbox at the venue; letters are handed to authors when they visit TLF. Hand-drawn pillar-box illustration (`LetterboxIllustration.tsx`, no stock imagery), three steps (Write · Post · Delivered), "Last date to post your letter: 3rd December" (the TLF–India Post letterbox is at the venue before the festival); below it a haldi panel for **Special TLF Post Cards** — collect a free card at the festival, write to a loved one, post in the TLF–India Post Post Box at the venue, delivered anywhere in India; post between 4th and 6th December (hand-drawn `PostcardIllustration`); India Post logo, link to the Maharashtra Times clipping (`/in-the-news#maharashtra-times-ek-patra-dil-se`).
3. **Interactive Schedule:** tabs Day 1 / Day 2 / Day 3 (with dates) plus "To be scheduled" while sessions lack a day. Day 1 has the Rangmanch competition rounds (11 AM–1 PM) and the evening opening (from 3:45 PM); Days 2–3 run 10 AM to evening. Readings, performances, breaks and ceremonies appear as quieter, non-clickable rows (`InterludeRow.tsx`) between talks; stage filter appears once a day has more than one venue. Every session shows a `[मराठी]` / `[हिंदी]` / `[English]` / `[Hinglish]` tag, participant thumbnails (only for people with a photo — no initials placeholders), and opens a details dialog with speaker bios (no placeholder text when a bio is missing) and a "Register for Free" button (Google Form, new tab) with "Entry on first come first basis."
4. **Venues:** venue card (`SITE.venue`) + "Inside the venue" (`SITE.spaces`: Exhibition Galleries — hall next to the lifts, 3rd floor; Literary Sessions — Mini Auditorium, 3rd floor), plus stage names once sessions use them. The session dialog falls back to `SITE.venue` when a session has no stage.
5. **Registration:** free-entry message noting "Entry on first come first basis" (the hero Entry block reads "Free for all · Register early, entry on first come first basis"), "Register for Free" button to the Google Form (new tab), contact email. Set `SITE.registrationUrl` to null to show "Registration opens soon" instead.

### About page (`/about`)
- Mission, Vision and Festival History carried over verbatim from the previous edition's About page, plus the 2026 entry.
- "Meet Our Team" only (15 Nov 2026), in this order: Dr. Anagha Karkhanis (President, RCTH), Atul Bhide, A S Kumar (Co-Convener, TLF), Dr. Sujata Jadhav (Curator – Page to Stage & Likhayee Forum, NCPA), Vasant Bhat (Secretary, RCTH) — `src/lib/team.ts`. Below it (16 Nov 2026), with slightly smaller round photos: TLF-2026 Pillars of Support (Samir Limaye, Vijay Shetty, Yashodhara Bhide); Team TLF-2026 Competitions (Sucheta Rege, Kalita Subramanian, Nandita Ganguly, Aneetha Satish, Gautam Banik, Shrirang Date); Team TLF-2026 Galleries (Manjiri Limaye, Nilima Nagavkar, Shrirang Date, Madhavi Naik-Kanade); Logistics In-charge (Shrirang Date); Website Design and Creation (Aniket Kanade); Tech Support (Gautam Banik). Teams take only the width they need and share rows on desktop when they fit; `pairWithNext` keeps Website Design and Creation and Tech Support on the same row. Photos from `ContentReference/AboutPhotos/` (square-cropped on the face) or `public/images/team/`. The 2025 Moderators / Event Management groups stay in the data with `hidden: true`. Members without a photo would show initials; all five now have photos. Team photos are shown in natural colour always (`tone="natural"`) — no sepia and no hover/focus effect.

### Competitions page (`/competitions`)
- One card per competition: poster (opens full size) beside transcribed details — prompt, word/time limit, languages, prizes, guidelines, eligibility, submission email (or "Submission details to be announced").
- Current competitions: Meri Story, Chitrakathi, My Dream Thane / India and Me, Thane in Ten Frames, Rangmanch.
- Submissions have closed: `SUBMISSIONS_OPEN = false` in `competitions.ts` hides every "Submit your entry" button and its address (emails stay in the data). Set it to `true` to bring them back. While closed, each poster carries a sindoor corner ribbon reading "Registrations Closed". Under each poster, `RESULTS_NOTE` ("Results Awaited") is shown until set to null.

### In the News page (`/in-the-news`, added 1 Dec 2026)
- Press clippings from `src/lib/press.ts` (images in `public/images/press/`, sources in `ContentReference/Press Coverage/`): framed scrapbook-style columns; each opens full size in a new tab, with publication (English + Devanagari), strap, headline as printed (`lang`) and a plain-English line that only translates the headline. No dates are shown until known (`date` field).

### Galleries page (`/galleries`, added 21 Nov 2026)
- Four galleries from `src/lib/galleries.ts` (only facts the festival supplied — add specifics there as they are confirmed): Proverbs Gallery (10 Indian languages, QR codes to English meanings), Films & Books Gallery (well-known films based on books), Thane In Ten Frames (photos by the competition's winners; links to the competition), and a Special Corner of the Institute for Oriental Study (rare manuscripts and books — shown with the institute's own image, `poster` in galleries.ts, instead of a designed flyer since 25 Nov). `GALLERY_INFO`: open on all three festival days, Exhibition Galleries (hall next to the lifts, 3rd floor), inaugurated Fri 4 Dec 3:45 PM.
- Each gallery is a poster-style flyer (`GalleryFlyer.tsx`, 4:5 from `sm`, auto height on phones) with the TLF logo, kicker, title, a flat hand-drawn motif (`GalleryMotif.tsx`), tagline and a tone-coloured dates/venue band; highlights listed under it. 2×2 grid on desktop.
- Shareable exports live in `ContentReference/gallery-flyers/` (social 1080×1350, print 2400×3000 at 300 dpi) — regenerate by screenshotting `[data-flyer]` elements at high device-scale and resizing.

## Step-by-Step AI Workflow Rules
1. **Parser First:** Content goes through `src/lib/markdown.ts`; extend its zod schemas (and the `_template.md` files) before using a new field in UI.
2. **Language Spacing:** Verify that layout spacing accommodates both English and Devanagari characters gracefully before finalising any UI container dimensions.
3. **Component Separation:** Fully isolated, reusable components in `src/components/` (e.g. `AuthorCard.tsx`, `ScheduleTabs.tsx`, `SessionModal.tsx`). Client components import from `@/lib/languages`, never values from `@/lib/markdown` (types only).
4. **Pre-Review Check:** Before asking the user for feedback, verify contrast ratios for text on cream backgrounds (WCAG AA ≥ 4.5:1), ensure mobile viewport padding (`px-4` minimum) and no horizontal scroll at 390px, and run `npm run content:check`, `lint`, `typecheck` and `build`.
5. **Build Rules:** Build the website to run locally first, later it needs to be hosted on Vercel. Branches: `hero-motion` (clean look), `look-2` (vibrant), `look-3` (clean + colour); content changes apply to all three.

## Reference
**Live since 16 Nov 2026:** https://www.thanelitfest.in (and thanelitfest.in → www) serve look 3 from the Vercel project `tlf` (production deploys from branch `look-3`; `vercel deploy --prod` updates the public site — use `--target=preview` for review). The 2025 site is archived at https://tlf2025.thanelitfest.in.
This website is live at https://www.thanelitfest.in/ The website at the address currently is for last years edition. It can be used for reference as specifics are changing this year, but attributions such as sponsors, credits, about us page etc. remain the same.
