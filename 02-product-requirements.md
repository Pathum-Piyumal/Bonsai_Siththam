# Roots of Ceylon | Product requirements document (PRD)

**ROC-02 · v1.0 · 2026-11-24 · Proposed · Owner: Product owner**  
Baseline scope and acceptance requirements. See ROC-03 for stories, ROC-04 for UX, ROC-05 for implementation, ROC-06 for delivery.

## 1. Problem and objectives
Beginners need a coherent way to learn locally appropriate bonsai practices, while the founder needs a maintainable way to publish existing HTML lessons and document real trees. Deliver a fast public academy, gallery, journey and journal without requiring accounts. Later, enable individual tracking, utilities and a sustainable business. Do not depend on AI, payments or a large user base for MVP success.

## 2. Users and permissions
| Role | Allowed |
|---|---|
| Visitor | Read published lessons, gallery, tree records, blog and species; search; subscribe with consent |
| Learner (P1) | Visitor access plus own progress, notes, bookmarks, quiz attempts and private trees |
| Editor / admin | Manage content and founder tree records, draft/review/publish, moderate where enabled |
| Reviewer | Review assigned content, record findings; cannot publish unless separately authorized |
| Moderator (P2) | Review reports and hide community content, not access private notes |
| Seller (P3) | Future verified commerce role, no privileges in MVP |

## 3. Scope and functional requirements
P0 = launch (M1–2); P1 = growth (M3–6); P2 = post-launch experiments (AI prototype optional M6); P3 = commercial/advanced future. IDs are shared with all documents. Public records show only published, approved content. Full acceptance criteria in ROC-03.

| ID | Requirement / expected outcome | Priority |
|---|---|---|
| F01 | Responsive homepage, navigation, about, contact, privacy and accessible error pages | P0 |
| F02 | Course/module index, lesson metadata, prerequisites, previous/next and reliable HTML lesson rendering | P0 |
| F03 | Lesson text search, glossary, references, review labels and related lessons | P0 |
| F04 | Accessible gallery with tags, filters, image viewer, credits and captions | P0 |
| F05 | Public founder tree profiles with dated activity and before/after photographs | P0 |
| F06 | Blog and learning-in-public articles with categories and related content | P0 |
| F07 | Admin publishing workflow for approved content, uploads and audit trail | P0 |
| F08 | SEO metadata, sitemap, canonical URLs, structured content and aggregate usage analytics | P0 |
| F09 | Consent-based newsletter subscription/unsubscription and feedback/contact | P0 |
| F10 | Account authentication, recovery, profile, export and deletion | P1 |
| F11 | Persistent progress, bookmarks, private notes and resume lesson | P1 |
| F12 | Interactive quizzes, explanations, practical assignments and completion record | P1 |
| F13 | Tropical species library, filters, reviewed care profiles and climate caveats | P1 |
| F14 | Private personal tree collection, logs, photos, costs and export | P1 |
| F15 | Care observation reminders, calendar and user-controlled notifications | P1 |
| F16 | Soil-volume and expense calculators, species selection quiz, pot planning | P1 |
| F17 | Sinhala/English locale structure and reviewed translated content | P1 |
| F18 | Virtual 2D styling studio: upload, annotate, mock up and save concepts | P2 |
| F19 | RAG assistant with reviewed corpus, cited answers and uncertainty controls | P2 |
| F20 | Community profiles, discussions, public collections, report and moderation | P2 |
| F21 | Completion certificates and optional premium educational resources | P2 |
| F22 | AI-assisted species/health triage with uncertainty and safe escalation | P3 |
| F23 | Shop for own plants and products, inventory, checkout and orders | P3 |
| F24 | Third-party marketplace, verified sellers, disputes and payouts | P3 |
| F25 | Optional sensor data and IoT moisture monitoring, not automatic watering | P3 |

## 4. Primary workflows
**Public learning:** Home → academy → module → lesson → next lesson. HTML must remain readable without login; if a legacy interactive component fails, show content fallback and report action. P1 introduces optional saved progress; never block free lessons with sign-in.

**Founder publishing:** Create draft → attach content/media and rights → validate → reviewer notes → approve → publish → sitemap/cache refresh → correction or unpublish. A review is required for factual care content. If no reviewer is available, do not label content expert-reviewed; hold high-risk instructions from publication.

**Tree journey:** Gallery or journey index → tree detail → chronological logs → image comparison → related care guide. Founder can keep cost or sensitive location private.

**Personal cultivation (P1):** Sign in → create private tree → choose species or unknown → log observation → optionally schedule inspection → review timeline/export. Never imply that a reminder is a mandatory watering schedule.

## 5. Business rules
- Public content states: draft, in_review, approved, published, archived. Changes to published content create a revision; previously published version remains visible until replacement approved.
- All public media has ownership/license, alt text and visibility. Strip GPS metadata; restrict original uploads and serve derivatives.
- Dates are stored UTC where timestamped; display Asia/Colombo by default; costs use LKR integer minor units. Unknown species and dates are allowed and labeled.
- Progress tracks stable lesson IDs and version; new versions do not silently erase previous completion. Quiz answers are graded server-side for persisted completion.
- Learner notes, photos and trees private by default. Explicit sharing only in P2; no public personal details by default.
- Clinical-like certainty, universal care schedules and irreversible recommendations from AI are prohibited. In commerce, avoid wild-collected stock without documented lawful provenance.

## 6. Non-functional requirements (NFR)
| ID | Target / verification |
|---|---|
| N01 | Mobile-first; usable at 320 CSS px; keyboard navigation, visible focus, accessible form errors; target WCAG 2.2 AA, audit manually and with axe. |
| N02 | Aim p75 LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 on key pages once field data sufficient; lab mobile check before launch; lazy-load gallery. |
| N03 | Public availability objective 99.5% monthly after launch; measure with uptime probe; no contractual SLA. |
| N04 | All private data protected by server checks and row-level policies; HTTPS, input validation, secure cookies, rate limits; zero known critical/high unresolved launch vulnerabilities. |
| N05 | No secrets in client bundles or Git; audit dependency updates; CSP; sanitized or isolated imported HTML; tests for XSS and cross-user access. |
| N06 | Daily database backup where supported; weekly export of content/media manifest; target RPO 24h / RTO 8h once accounts enabled; prove restore before launch of P1. |
| N07 | All core routes tested on current desktop and mobile browsers; CI lint, typecheck, unit and E2E; migration tested from empty database. |
| N08 | Sinhala Unicode rendering; correct language tags; no untranslated placeholders labeled as complete; translations independently reviewed. |
| N09 | Privacy: consent logs, minimal analytics, access/export/delete workflow, documented retention; no private data in analytics or error payloads. |
| N10 | Maintainability: modular boundaries, stable IDs, versioned migrations, documented setup and rollback; no microservices in MVP. |

## 7. Release criteria
P0: all F01–F09 acceptance checks, import inventory and rights checks completed for published lessons; at least one reviewed module or clearly labeled reviewed subset; 5 user tests, 4 successful lesson journeys; no blocker accessibility/security defects; production smoke test, rollback and backup evidence. P1: authorization isolation and restore tested, deletion/export verified, reminders opt-in, accounts not required for free content. P2/P3: separate investment decision, safety review and operational readiness before public availability.

## 8. Constraints, assumptions and open questions
One part-time developer; 6–8 hours/week planning baseline; existing lesson files not inspected yet. Sinhala-first, English expansion based on demand. Brand name, domain, external review availability, actual HTML dependencies, hosting terms and budget need confirmation. Use static public content and simple admin workflow before adding a full CMS. Scope changes require impact assessment on IDs, schema, UX and milestones.

## 9. Out of scope for initial launch
User-generated public posts, full multilingual translation, paid products, subscriptions, payment processing, automated AI diagnosis, 3D simulation, sensor hardware, logistics and marketplace. Do not implement unused tables/services just to anticipate these capabilities.
