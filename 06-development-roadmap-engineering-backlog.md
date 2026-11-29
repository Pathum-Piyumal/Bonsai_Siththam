# Roots of Ceylon | Development roadmap and engineering backlog

**ROC-06 · v1.0 · 2026-11-24 · Proposed · Owner: Project manager / technical lead**

## 1. Delivery strategy
Six-month part-time baseline; 26 weeks × 6–8 hours/week = 156–208 hours of focused engineering availability. Actual effort depends on HTML complexity and academic schedule. Prioritize P0 public release, then P1 slices. P2 AI is a conditional prototype, not a commitment. P3 is unestimated discovery only. The detailed backlog contains 42 estimated tasks totaling 157 ideal hours (including 11 optional AI hours). Public launch timing is aggressive: if weekly capacity is insufficient, extend M2 rather than skip review or security. Tasks default to Planned. See the task progress table for exceptions and evidence. Review capacity weekly and cut optional scope rather than skip quality gates.

| Milestone | Weeks | Outcome / exit gate |
|---|---|---|
| M1 Foundation | 1–4 | Brand, repo, CI, data model, import spike, responsive shell; fixture lesson renders safely |
| M2 Public MVP | 5–8 | F01–F09; reviewed course subset, gallery, founder journey, journal, publishing; usability and launch gates |
| M3 Learning identity | 9–12 | F10–F12 account isolation, progress, quizzes, export/delete; restore drill |
| M4 Cultivation knowledge | 13–16 | F13–F14 species and private tree collection, export, photos |
| M5 Retention tools | 17–20 | F15–F17 reminders, utilities, locale framework; translations as reviewed |
| M6 Harden and evaluate | 21–26 | Quality, analytics, user interviews, backlog review; optional F19 offline prototype if capacity and evidence allow |

## 2. Task execution rules
Task ID = E##-T##; estimates are ideal focused hours, not deadlines. Dependency `—` means no prerequisite except prior repo setup. Owner is founder unless reviewer explicitly listed. Acceptance evidence is a test, artifact, review note or measured result. Mark Done only after evidence is linked. Start with one task at a time, keep PRs small, do not implement future scope. If a task exceeds estimate by 50%, split and replan.

## 3. Engineering backlog
| Task | Feature / milestone | Work and completion evidence | Depends | h |
|---|---|---|---|---:|
| E01-T01 | F01 / M1 | Confirm project scope, provisional brand, budget and ADRs; commit baseline docs | — | 2 |
| E01-T02 | N10 / M1 | Verify project-local Git setup and initialize Next.js TypeScript, package lock, env example and README; clean clone builds | T01 | 3 |
| E01-T03 | N07 / M1 | Configure lint, typecheck, Vitest, Playwright and CI; intentional failing test blocks merge | T02 | 3 |
| E01-T04 | F01 / M1 | Implement design tokens, Sinhala fonts, responsive nav/footer and error pages; 320px/keyboard test | T02 | 4 |
| E01-T05 | N04 / M1 | Configure local Supabase, migrations, profiles/staff roles, RLS; anonymous/role denial tests | T02 | 4 |
| E02-T01 | F02 / M1 | Inventory actual HTML files, hashes, dependencies, licenses; write import report and risk flags | E01-T02 | 3 |
| E02-T02 | F02 / M1 | Spike sanitized reader and isolated legacy runtime; demonstrate fixture and XSS rejection | E02-T01 | 5 |
| E02-T03 | F02 / M1 | Create course/module/lesson/revision schema, seed fixture; migration tests | E01-T05 | 3 |
| E02-T04 | F02 / M2 | Implement validated importer, metadata and assets manifest; repeat import deterministic | E02-T02,T03 | 4 |
| E02-T05 | F02 / M2 | Implement index, module page, reader and prev/next; E2E deep link and boundaries | E02-T04,E01-T04 | 4 |
| E02-T06 | F03 / M2 | Implement published text search, glossary, citations and review metadata; Sinhala search fixture | E02-T04 | 3 |
| E03-T01 | F07 / M2 | Build protected admin draft/revision editor and preview; staff/visitor authorization tests | E02-T03 | 4 |
| E03-T02 | F07 / M2 | Implement review, publish/unpublish, audit and cache invalidation; stale/draft rejected | E03-T01 | 4 |
| E03-T03 | F04/F07 / M2 | Secure media upload, derivatives, rights, alt, GPS stripping; invalid file test | E01-T05 | 4 |
| E03-T04 | F04 / M2 | Gallery filters, accessible lightbox and credits; mobile/keyboard test | E03-T03 | 3 |
| E03-T05 | F05 / M2 | Founder tree/log schema, approved snapshots and timeline; private logs absent from public | E03-T02,T03 | 4 |
| E03-T06 | F05 / M2 | Dated before/after comparison; accessible alternative and tree consistency test | E03-T05 | 2 |
| E03-T07 | F06 / M2 | Journal list/detail and related links; draft 404 test | E03-T02 | 2 |
| E04-T01 | F08 / M2 | SEO metadata, canonical, sitemap and analytics events; draft URLs excluded | E02-T05,E03-T07 | 3 |
| E04-T02 | F09 / M2 | Consent-based subscription, unsubscribe, feedback and rate limits; duplicate/opt-out tests | E01-T05 | 4 |
| E04-T03 | F01 / M2 | Assemble public homepage and meaningful CTAs; links and responsive smoke tests | E02-T05,E03-T04,T05,T07 | 2 |
| E04-T04 | N01–N10 / M2 | Review actual lesson subset, asset rights, security, usability sessions, performance and launch checklist; record blockers | E04-T01,T02,T03 | 5 |
| E04-T05 | M2 release | Deploy preview then production; smoke test, rollback runbook and baseline metrics | E04-T04 | 3 |
| E05-T01 | F10 / M3 | Learner auth, verified login/recovery/logout; session and cross-account tests | E04-T05 | 4 |
| E05-T02 | F11 / M3 | Progress, resume and bookmarks schema/API/UI; idempotency and owner isolation | E05-T01 | 4 |
| E05-T03 | F11 / M3 | Private notes CRUD; owner denial tests | E05-T01 | 3 |
| E05-T04 | F12 / M3 | Versioned quiz/assignment model, server grading, explanations and attempts; answer key not public | E05-T01 | 5 |
| E05-T05 | F10/N06 / M3 | Account export/delete, retention and backup restore drill; prove owned data only | E05-T02,T03,T04 | 5 |
| E06-T01 | F13 / M4 | Species schema, content workflow, filters and care template; reviewer signs sample guide | E03-T02 | 4 |
| E06-T02 | F14 / M4 | Private tree create/edit/delete, log/measurement/cost schema and RLS; two-account tests | E05-T01,E06-T01 | 5 |
| E06-T03 | F14 / M4 | Private image uploads, tree timeline and expense summary; signed URL expiry test | E06-T02,E03-T03 | 4 |
| E06-T04 | F14 / M4 | Tree export and account deletion extension; manifest and ownership test | E06-T03,E05-T05 | 3 |
| E07-T01 | F15 / M5 | Observation reminders and calendar; timezone and cancellation tests | E06-T02 | 4 |
| E07-T02 | F15 / M5 | Opt-in email notifications, outbox and retries; duplicate prevention and unsubscribe | E07-T01,E04-T02 | 4 |
| E07-T03 | F16 / M5 | Soil calculator and expense calculator; boundary/rounding tests | E01-T04 | 3 |
| E07-T04 | F16 / M5 | Species selection quiz and pot planning utility; clear limitations and unknown outcomes | E06-T01 | 4 |
| E07-T05 | F17 / M5 | Locale routes, dictionary and translation links; missing translation state; review sample English content | E02-T05 | 4 |
| E08-T01 | N01–N10 / M6 | Full regression, accessibility, security, performance and restore review; release evidence | E07-T05 | 5 |
| E08-T02 | F08 / M6 | Evaluate funnel, five follow-up interviews and prioritized improvements; metrics report | E04-T05 | 4 |
| E08-T03 | F19 / M6 optional | Define reviewed corpus, offline retrieval baseline and 30-question eval set; no public endpoint | E08-T02 | 6 |
| E08-T04 | F19 / M6 optional | Offline citation/abstention prototype, latency/cost and safety report; approve or reject beta | E08-T03 | 5 |
| E08-T05 | M6 release | Update docs, ADRs, README, demo, changelog and next-quarter decisions | E08-T01,T02 | 3 |

Within each epic, abbreviated dependency Txx means the same epic; in a comma-separated list following an explicit E##-T##, subsequent Txx means that explicit epic until another epic is named. This avoids ambiguous shorthand when importing issues: expand IDs first.

### Task progress

| Task | Status | Evidence |
|---|---|---|
| E01-T01 | Done | [Project baseline](docs/project-baseline.md) and [learning report](docs/learning/E01-T01-project-baseline.md). Project-local Git was initialized here to commit the baseline. |
| E01-T02 | Done | Scaffold commit `64a7794`, [local setup guide](README.md) and [clean-clone verification](docs/learning/E01-T02-project-scaffold.md#10--testing-quality-assurance-and-verification). |

E01-T03 is the next eligible task in the first-sprint sequence. E01-T01 established the planning baseline for F01. F01 implementation and story checks remain assigned to later tasks.

## 4. Deferred backlog (not committed)
| Epic | Feature | Discovery and engineering tasks | Entry gate |
|---|---|---|---|
| E09 Studio | F18 | T01 canvas prototype; T02 upload/private assets; T03 annotation/undo; T04 version export; T05 accessibility and usability | Users request design planning; privacy review |
| E10 AI beta | F19/F22 | T01 corpus governance; T02 retrieval API; T03 citation evaluation; T04 rate/cost caps; T05 beta safety review; T06 separate image dataset and triage evaluation | E08-T04 passes; reviewed dataset and budget |
| E11 Community | F20 | T01 rules and moderation staffing; T02 profiles/public consent; T03 posts/comments; T04 reports/audit; T05 abuse tests | Moderation capacity and demand |
| E12 Learning products | F21 | T01 completion rules; T02 certificate verification/revocation; T03 premium entitlement; T04 payments/refunds testing | Expert review and paid interest |
| E13 Own shop | F23 | T01 regulatory/fulfillment discovery; T02 inventory; T03 orders; T04 payment/webhook sandbox; T05 fulfillment/refunds; T06 pilot reconciliation | Healthy lawful stock, positive contribution, legal readiness |
| E14 Marketplace | F24 | T01 seller vetting; T02 listings; T03 disputes; T04 payouts; T05 fraud/privacy/security review | Own shop stable; operational resources |
| E15 Sensors | F25 | T01 hardware feasibility; T02 device identity; T03 telemetry ingestion; T04 charts/stale alerts; T05 calibration trial | Measured user need and hardware budget |

All deferred tasks require story-level acceptance, effort estimate, owner and dependency review before sprint commitment.

## 5. Definition of ready / done
Ready: linked F/story ID, outcome, acceptance criteria, dependencies satisfied, estimate, reviewed safety/privacy impact, fixture/test data identified. Done: code and docs committed, lint/typecheck/tests pass, acceptance evidence captured, no secrets, migrations reproducible, responsive and accessible UI, security negative tests for protected data, reviewed content/rights when relevant, no unresolved blocker, PR reviewed (self-review documented if solo), status updated. No new task starts until current task is done or explicitly blocked.

## 6. First sprint (week 1–2)
Goal: reproducible app skeleton and known lesson-import risks. Select E01-T01, E01-T02, E01-T03, E02-T01 first (11 estimated hours). If time remains, begin E01-T04. Do not build AI, commerce or all dashboards. Demo clean clone, green CI, import inventory and initial visual shell. Retrospective: what was learned, actual hours, blockers, scope changes. Next sprint selects safe import spike and initial data model.

## 7. Management cadence and governance
Weekly: select one small goal, review capacity, record actual effort and blockers, demo working slice, update next task. Monthly: review metrics and business gate with editorial reviewer where possible. Decision log fields: ID/date/context/options/decision/consequence/owner/revisit trigger. Risk register from ROC-01 is reviewed monthly. Changes affecting security, cost or scope update PRD, catalogue and architecture before implementation.

Issue template:
```markdown
## Task E##-T## — title
Feature/story: Fxx / Fxx-Syy
Milestone / priority:
Objective:
Dependencies:
Acceptance checks:
Test plan:
Estimated / actual hours:
Security/content considerations:
Evidence (PR, test report, screenshots):
Status: Planned | Ready | In progress | Blocked | Review | Done
```

## 8. Codex working protocol
Read all six docs once and follow the current task only. Inspect existing repo before changing files. State assumptions and intended file changes; preserve existing behavior and content. Write implementation and tests together. Run available lint, typecheck, unit/integration/E2E checks and report actual results (including skips/failures). Never claim a test ran if not executed. No production deployments, destructive migrations, paid services or secret changes without explicit approval. End each task with summary, files changed, verification evidence, concepts learned, remaining risks and proposed next task. Update task status only with evidence. Ask for missing actual HTML files at import stage if not present; do not fabricate lessons.
