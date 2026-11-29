# Roots of Ceylon | UI/UX design system and page wireframes

**ROC-04 · v1.0 · 2026-11-24 · Proposed · Owner: UX / frontend lead**

## 1. Design intent
A calm, editorial botanical identity with practical learning tools. Emphasize real photography, readable Sinhala, honest progress and accessible navigation. Avoid ornamental animations that distract from study. Visual hierarchy: one primary action per page, clear page titles, restrained cards and contextual help.

## 2. Design tokens
| Token | Value / use |
|---|---|
| forest-900 | #203D2B — primary text, navigation, primary button background |
| moss-600 | #718C53 — decorative accents and graphics; do not assume text contrast |
| earth-300 | #C1AC85 — decorative borders and natural accents |
| ivory-50 | #F4F1E8 — page canvas |
| ink-900 | #262925 — body text |
| surface | #FFFFFF — cards, reader and forms |
| muted | #526157 — secondary text |
| error | #A12626 — error text, always paired with wording/icon |
| focus | #235AB0 — 2px outline with 2px offset |
| spacing | 4, 8, 12, 16, 24, 32, 48, 64 px |
| radii | 6px inputs, 12px cards, 20px feature panels |
| shadows | subtle 0 4px 16px rgba(32,61,43,.08); use borders for structure |
| motion | 120–200ms transitions; respect prefers-reduced-motion |

Typography: Noto Sans Sinhala for Sinhala UI and body; Noto Sans or system sans for English UI; optional Noto Serif for English editorial headings. Host licensed fonts locally if practical. Body 16–18px, line-height 1.65–1.85 (Sinhala test); H1 36–48 desktop / 28–34 mobile; H2 24–32; H3 20–24; captions 14px. Never force uppercase Sinhala. Reader max-width 75ch; wider for diagrams. Verify actual contrast for every component (4.5:1 ordinary text, 3:1 large text and meaningful UI boundaries). Do not use moss on ivory for small text unless tested.

## 3. Layout and responsive rules
Mobile-first: 320–639px single column; 640–1023px flexible two columns; ≥1024px desktop grid, max width 1200px and 24–32px gutters. Lesson reader uses 250px contents rail, central reader and optional 200px chapter outline on wide screens; collapse rails into accessible drawers on small screens. Touch targets aim 44×44px. Gallery 1/2/3 columns depending width. Use intrinsic image ratio and reserved dimensions; no horizontal scrolling except explicitly labeled wide diagrams/tables. Header stays compact, not obstructing focus.

## 4. Information architecture
| Route | Page / feature | Access |
|---|---|---|
| /[locale] | Home F01 | Public |
| /[locale]/academy | Course index F02 | Public |
| /[locale]/academy/[course]/[module]/[lesson] | Lesson reader F02/F03/F11/F12 | Public + optional personal controls |
| /[locale]/search | Search F03 | Public |
| /[locale]/gallery | Gallery F04 | Public |
| /[locale]/journey/[tree] | Tree timeline F05 | Public published only |
| /[locale]/journal/[slug] | Articles F06 | Public |
| /[locale]/species/[slug] | Species guide F13 | Public P1 |
| /[locale]/tools/[tool] | Utilities F16 | Public P1 |
| /[locale]/dashboard | Learning dashboard F10–F12 | Auth P1 |
| /[locale]/garden/[treeId] | Personal collection F14–F15 | Owner P1 |
| /[locale]/studio | Styling workspace F18 | Auth P2 |
| /[locale]/assistant | Assistant F19 | Controlled beta P2 |
| /[locale]/community | Community F20 | P2 |
| /[locale]/shop | Shop F23 | P3 |
| /admin | Editorial workspace F07 | Authorized staff |

Default locale si; English only for reviewed pages. Root redirects consistently. Breadcrumbs on deep routes, active nav indicator, search accessible from header. Account controls only appear when available.

## 5. Component specification
| Component | Variants / behavior |
|---|---|
| Button | Primary, secondary, text, destructive; default/hover/focus/disabled/loading; prevent double submit |
| Lesson card | Title, level, duration if known, status; whole card link with distinct focus |
| Progress indicator | Text count + bar; not color only; accessible value; no fake progress for visitors |
| Media card | Responsive image, caption, credit, tags; fallback for failed image |
| Filter bar | Multi-select tags, clear, result count, URL-backed public state; announce changed results |
| Dialog/drawer | Focus trap, Escape, accessible title, return focus, scroll lock |
| Form field | Label, help, error linked via aria-describedby; preserve entered values on failure |
| Timeline | Date, action, description, media; chronological reading order |
| Notice | Info/warning/error/success with icon and explicit wording |
| Empty state | Reason and actionable next step; distinguish empty, failure and access denied |
| Review badge | Draft, in review, reviewed/published; public only truthful review metadata |
| Language selector | Sinhala / English; link equivalent content or explicit fallback |

## 6. Wireframes
Low-fidelity responsive layouts; brackets denote controls, not final copy. All photography uses owned/licensed assets. Full desktop layouts shown as ASCII for repository readability.

### W01 Homepage (F01, F08, F09)
```text
+------------------------------------------------------------------+
| ROOTS OF CEYLON  Academy  Journey  Gallery  Journal  Search [SI/EN] |
+------------------------------------------------------------------+
| Small Trees. Timeless Art.        | Original hero tree photograph |
| Learn tropical bonsai in Sinhala. |                               |
| [Start learning] [Explore trees]  |                               |
+------------------------------------------------------------------+
| Learning path       | Latest tree update   | Featured article     |
| [Module cards]      | [Photo + date]       | [Read]                |
+------------------------------------------------------------------+
| About the founder / honest learner journey                         |
| Newsletter [email] [consent] [Subscribe]                          |
| Footer: contact | privacy | credits | social                      |
+------------------------------------------------------------------+
```
Mobile order: brand/menu → hero title/action → image → learning cards → tree update → article → subscription → footer. Avoid autoplay video.

### W02 Academy and module (F02/F03)
```text
+---------------------------------------------------------------+
| Home / Academy     [Search lessons]                            |
| Bonsai Mastery Academy        Beginner · Sinhala               |
| Course introduction, outcomes and review status                |
+----------------------+----------------------------------------+
| Module 01           | 01 Introduction           [Read]        |
| Module 02 (planned) | 02 ...                                |
|                     | 08 Tree biology          [Read]        |
|                     | 09 Choosing a tree       [Read]        |
|                     | 10 Tools                 [Read]        |
+----------------------+----------------------------------------+
| Glossary | References | Feedback                              |
+---------------------------------------------------------------+
```
Never show uncreated lessons as available. Planned modules clearly labeled and not linked to broken pages.

### W03 Lesson reader (F02/F03/F11/F12)
```text
+----------------------------------------------------------------+
| Academy / Module / Lesson       [Contents] [Bookmark P1]        |
+----------------+-------------------------------+---------------+
| Module lessons | Lesson 08: Tree biology       | On this page  |
| > 08 current   | Review status / updated date  | - Objectives  |
|   09 next      | Learning objectives           | - Concepts    |
|                | Imported article + diagrams   | - Exercise    |
|                | [Interactive exercise]        | - References  |
|                | References / report issue     |               |
|                | [Previous] [Next]             |               |
|                | [Mark complete P1]            |               |
+----------------+-------------------------------+---------------+
```
Mobile: breadcrumb, title/review, contents drawer, article, bottom navigation; persistent action must not hide text. Legacy iframe has title, isolated assets, fallback standalone link. Do not trap scrolling.

### W04 Gallery (F04)
```text
| Bonsai Gallery                  [Search]                      |
| [Species v] [Style v] [Own / Inspiration] [Clear]   12 results |
| +-----------+  +-----------+  +-----------+                   |
| | photograph|  | photograph|  | photograph|                   |
| | name/date |  | name/date |  | name/date |                   |
| +-----------+  +-----------+  +-----------+                   |
| [Load more]                                                   |
| Viewer: [Close] [Previous] image [Next] | credit | tree link   |
```
Filter controls remain above results on mobile. Provide explicit next/previous buttons rather than swipe-only navigation.

### W05 Journey / tree profile (F05)
```text
| My Bonsai Journey / BN-001                                    |
| [Current photograph]   Tree nickname / species / style        |
|                        Acquired / development stage           |
| [Compare two dated photos]                                    |
| Timeline: [Newest first v]                                    |
| 24 Nov 2026 | Observation | Photo | what changed / uncertainty |
| Earlier date| Activity    | Photo | lesson learned             |
| Related species guide / relevant course lesson                |
```
Show only approved public logs; original photo dates and labels visible; unknown species allowed.

### W06 Journal and species library (F06/F13)
```text
| Journal OR Species Library    [Search] [Category / climate v] |
| Featured article / guide | [Read]                             |
| Card: title, summary, date, review status, thumbnail           |
| Detail: H1 / scientific name / author / review metadata        |
| Article body OR traits, care, cautions, references             |
| Related lessons | report correction                           |
```

### W07 Learning dashboard and private garden (F10–F15)
```text
| Dashboard   [Learning] [My garden] [Settings]                  |
| Progress: 4 / 10 lessons | [Resume]                            |
| Bookmarks | Notes | Quiz attempts                             |
| My trees [Add tree]      | Upcoming observations               |
| [Tree card] [Tree card]   | [Edit] [Complete]                   |
| Tree detail: [Log activity] [Add photo] [Export]                |
| Private status | history | expenses | delete                   |
```
Mobile tabs become labeled controls. Private status visible; confirmation for deletion and future publication.

### W08 Utilities / studio / assistant (F16/F18/F19)
```text
| Bonsai Lab > selected tool                                     |
| Inputs / explanation           | Results / calculation        |
| [Reset] [Calculate]            | [Copy / export]              |
| Studio: [Upload] [Undo] [Redo]  | Canvas and layer controls     |
| Assistant: question / answer / cited sources / uncertainty     |
| Limitations + feedback                                        |
```
Canvas must offer text-based annotations and keyboard-accessible toolbar. AI input includes consent before image submission.

### W09 Editorial admin (F07)
```text
| Admin | Content | Media | Trees | Review queue | Audit         |
| [New draft] [Filter status]                                    |
| Title          Revision     Status      Updated     Action     |
| Lesson 08      3            In review   date        [Open]     |
| Editor: metadata | content upload | preview | rights | sources |
| Validation errors | reviewer notes | [Save draft] [Submit]   |
| Authorized publish screen: [Approve] [Publish] [Unpublish]    |
```
Use role-aware controls plus server authorization; preview never public by default.

### W10 Future community / shop (F20–F24)
```text
| Community [New post] [My collections] [Rules]                  |
| Post list / detail / replies / [Report]                        |
| Shop [Categories] [Cart]                                       |
| Product image / condition / provenance / price / availability  |
| Cart → delivery → review → payment → confirmation → orders    |
```
Future only; avoid placeholder checkout or misleading availability before implementation.

## 7. State and accessibility matrix
| State | Standard response |
|---|---|
| Loading | Reserved skeleton or short text; aria-busy; no endless spinner |
| Empty | Explain absence; offer clear filters, create record or browse |
| Error | Plain-language reason and retry; preserve user input; no stack traces |
| Offline | Explain network failure; local draft only if safely designed; never pretend saved |
| Forbidden | Generic access message; no private resource metadata |
| Destructive | Explicit target and consequence; confirmation; success only after server response |
| Success | Inline acknowledgment and updated state; screen-reader announcement |

## 8. UX validation plan
Five beginner sessions: find lesson 08, locate source, compare tree photos, return to module, report an error. Record completion, observed friction and device (not sensitive details). Target 4/5 complete the core learning flow unaided. P1 tests include create tree, log, export and privacy. Test Sinhala at 200% zoom, keyboard-only, reduced motion, screen reader, low bandwidth and actual mobile devices. Fix blocker issues before launch. Link F IDs to stories and screenshots in delivery evidence.
