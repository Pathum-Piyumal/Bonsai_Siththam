# Roots of Ceylon | Software architecture and database design

**ROC-05 · v1.0 · 2026-11-24 · Proposed · Owner: Technical lead**  
Architecture baseline, not a claim of deployed functionality. All framework versions, hosting terms and service limits must be checked and pinned during setup.

## 1. Architecture decisions
| ADR | Decision | Rationale / trade-off |
|---|---|---|
| ADR-001 | Next.js + TypeScript modular monolith | One deployable app, server rendering and shared types; avoids distributed operational overhead |
| ADR-002 | PostgreSQL + Supabase Auth/Storage | Relational integrity, managed auth and policy-based authorization; retain portable SQL and exports |
| ADR-003 | Versioned HTML imports with isolated legacy runtime | Preserves existing lessons; migration effort and search extraction needed; no arbitrary script in app origin |
| ADR-004 | Static/cached public pages, dynamic authenticated routes | Fast education pages; explicit invalidation on publication; private responses never shared-cache |
| ADR-005 | Sinhala-first locale routes, stable content identities | Future translations without duplicating progress identity; review each locale separately |
| ADR-006 | Add AI and commerce only after gates | Avoid recurring costs and safety obligations before validation; isolate behind interfaces |
| ADR-007 | Private-by-default storage and RLS | Defense in depth; requires negative authorization tests and careful service role use |

Alternatives rejected for MVP: microservices (operational cost); full headless CMS (extra integration before content workflow validated); embedding arbitrary HTML with innerHTML (XSS); mandatory login (discovery friction). Revisit ADRs only with measured evidence.

## 2. Context and container diagrams
```mermaid
flowchart LR
  Visitor[Visitor / learner] --> Web[Next.js web application]
  Admin[Editor / reviewer / admin] --> Web
  Web --> Auth[Supabase Auth]
  Web --> DB[(PostgreSQL)]
  Web --> Storage[(Object storage)]
  Web --> Legacy[Isolated legacy lesson origin]
  Web --> Mail[Email provider - consent / auth]
  Web -. optional later .-> AI[Python / FastAPI RAG]
  AI -. approved corpus .-> DB
```
Trust boundaries: browser is untrusted; application server validates all inputs and authorizes mutations; DB RLS restricts row access; storage policies enforce object access; legacy runtime is isolated from application cookies; external provider receives only data necessary for its task. Service-role credentials remain server-only.

```mermaid
flowchart TD
  UI[Routes and UI] --> Use[Application use cases]
  Use --> Domain[Domain rules and validators]
  Use --> Repo[Repository interfaces]
  Repo --> PG[PostgreSQL adapter]
  Repo --> Obj[Storage adapter]
  Use --> Events[Audit / notification / cache invalidation]
```
Modules: public shell (F01/F08), academy (F02/F03/F11/F12/F21), media (F04), trees (F05/F14/F15), editorial (F06/F07/F13/F17), identity (F09/F10), lab (F16/F18/F19/F22/F25), community (F20), commerce (F23/F24). No module imports another module's private persistence adapter; use application interfaces and stable IDs.

## 3. Repository layout
```text
roots-of-ceylon/
  app/                  # locale routes, admin, route handlers
  src/modules/          # academy, editorial, media, trees, identity, lab
  src/components/       # design system and layout
  src/lib/              # auth, db, validation, i18n, telemetry
  content/imports/      # original reviewed HTML; no secrets or unlicensed assets
  scripts/import/       # manifest, validation, asset extraction
  supabase/migrations/  # SQL schema, indexes, RLS
  supabase/seed.sql      # synthetic test data only
  tests/unit/           # pure rules, validators, calculators
  tests/integration/    # repository and authorization
  tests/e2e/            # public/admin/learner journeys
  docs/                 # six baseline documents + ADRs + runbooks
  .github/workflows/    # CI, deployment checks
  .env.example          # placeholder values only
```
Use TypeScript strict mode, schema validation at boundaries, consistent errors, no implicit privileged calls. Keep content source backups outside deployment artifacts if large.

## 4. HTML lesson ingestion (F02/F03/F07)
1. Inventory each existing lesson: path, SHA-256 hash, title, language, module/sequence, CSS, JavaScript, relative/external assets, quiz dependencies and rights. Actual files have not been inspected yet.
2. Validate HTML and assets; reject executable or external dependencies not explicitly approved; disallow traversal, remote automatic fetching and unsafe URL schemes. Cap upload size and expanded archive size.
3. Extract searchable semantic text, headings, glossary, citations, metadata and accessible image descriptions. Prefer sanitized structured content in normal reader for static lessons.
4. For required interactive legacy scripts, publish immutable assets on isolated origin with no auth cookies, restrictive CSP and sandboxed iframe with minimum permissions (allow-scripts only if needed; no allow-same-origin by default, no top navigation/forms/popups unless independently reviewed). No sensitive information passed into frame.
5. Use accessible frame title, fallback link and article summary; test keyboard and mobile behavior. Any message bridge is optional and must validate frame source, schema and per-session nonce; never trust frame completion for certified grading. Prefer migrate quizzes to native app components.
6. Stage revision, preview, review, approve, atomically change published pointer and enqueue revalidation/search refresh; preserve previous revision for rollback.

Example manifest:
```json
{"lessonId":"M01-L08","locale":"si","title":"How Bonsai Trees Grow","sequence":8,"source":"lesson-08.html","sha256":"<computed hash>","renderMode":"isolated-html","assets":[],"reviewStatus":"draft"}
```

## 5. Logical ER model
```mermaid
erDiagram
  PROFILES ||--o{ ROLE_ASSIGNMENTS : has
  COURSES ||--o{ MODULES : contains
  MODULES ||--o{ LESSONS : contains
  CONTENT_ITEMS ||--o{ CONTENT_REVISIONS : versions
  LESSONS ||--|| CONTENT_ITEMS : represented_by
  CONTENT_REVISIONS ||--o{ REVIEWS : receives
  PROFILES ||--o{ TREES : owns
  SPECIES ||--o{ TREES : classifies
  TREES ||--o{ TREE_LOGS : records
  TREES ||--o{ MEDIA : depicts
  PROFILES ||--o{ PROGRESS : tracks
  LESSONS ||--o{ PROGRESS : measured_for
  LESSONS ||--o{ QUIZZES : contains
  QUIZZES ||--o{ QUIZ_ATTEMPTS : receives
  PROFILES ||--o{ REMINDERS : schedules
  TREES ||--o{ REMINDERS : concerns
```
Content items model translated logical content by locale. A lesson identity has one or more localized content items; the diagram shows one item per locale (the physical relationship is one-to-many). Species, articles and tree publication entries also link to content items. Founder tree facts are private raw records; public views are approved snapshots, not automatic publication of private logs.

## 6. Physical data dictionary
All UUID PKs default gen_random_uuid() unless noted; timestamps timestamptz UTC; explicit foreign keys and delete policies. Use migrations, not production manual edits. P0 tables only at first; P1 additions behind gates.

| Table / phase | Key columns and constraints |
|---|---|
| profiles P0 | id UUID PK references auth.users(id) on delete cascade; display_name text; locale text default 'si'; created_at |
| role_assignments P0 | user_id FK profiles, role enum admin/editor/reviewer/moderator; composite PK; admin-only assignment |
| courses P0 | id, slug unique, level, sort_order, created_at |
| modules P0 | id, course_id FK restrict, slug, position positive; unique(course_id, slug), unique(course_id, position) |
| lessons P0 | id, module_id FK restrict, stable_code unique, position positive; unique(module_id, position) |
| content_items P0 | id, kind enum lesson/article/species/tree_snapshot/page, locale, slug, lesson_id nullable FK, published_revision_id nullable; unique(kind,locale,slug); unique(lesson_id,locale) for lessons; check kind/lesson consistency |
| content_revisions P0 | id, item_id FK restrict, version positive, title, summary, body_ref, render_mode, searchable_text, metadata jsonb, source_hash, author_id FK set null, state enum, created_at; unique(item_id,version), unique(item_id,id) |
| reviews P0 | id, revision_id FK restrict, reviewer_id FK set null, decision, notes, reviewed_at; preserve review history |
| media P0 | id, owner_id FK restrict, tree_id nullable FK cascade, storage_key unique, mime, bytes positive, width/height positive, alt, credit, license, visibility, captured_at nullable; derivative keys separate metadata |
| trees P0/P1 | id, owner_id FK cascade, species_id nullable FK set null, nickname, acquisition_date nullable, date_precision, intended_style, stage, private_notes, created_at; private default; public via snapshot only |
| tree_logs P0/P1 | id, tree_id FK cascade, activity_type, observed_at, notes, cost_minor bigint check ≥0, currency default LKR; measurements jsonb validated by app |
| species P0 stub/P1 full | id, scientific_name, taxon_key unique, common_names jsonb; care content via species_content join |
| species_content P1 | species_id FK, item_id FK unique, composite PK; app enforces kind and locale uniqueness |
| tree_publications P0 | tree_id FK cascade, item_id FK unique; composite PK; snapshot stores approved facts and public derivative IDs |
| revision_media P0 | revision_id FK cascade, media_id FK restrict, position; composite PK; publication requires eligible licensed derivative |
| audit_events P0 | id, actor_id nullable, action, entity_type, entity_id, request_id, occurred_at, redacted_details jsonb; append-only; no sensitive body |
| subscriptions P0 | id, email_normalized unique, status, consent_version, consent_at, verified_at, token_hash, unsubscribed_at; private |
| feedback P0 | id, item_id nullable FK set null, contact_email nullable, message, status, created_at; staff only |
| progress P1 | user_id FK cascade, lesson_id FK restrict, last_revision_id FK restrict, status, completed_at, updated_at; composite PK |
| bookmarks P1 | user_id FK cascade, lesson_id FK restrict, created_at; composite PK |
| notes P1 | id, user_id FK cascade, lesson_id FK restrict, body, updated_at |
| quizzes P1 | id, lesson_id FK restrict, version positive, question_set jsonb (private answer key), pass_score; unique(lesson_id,version) |
| quiz_attempts P1 | id, quiz_id FK restrict, user_id FK cascade, answers jsonb, score, submitted_at; immutable submission |
| assignment_records P1 | id, user_id FK cascade, lesson_id FK restrict, observation, completed_at |
| reminders P1 | id, user_id FK cascade, tree_id nullable FK cascade, kind, due_at, timezone, status, channel, opt_in; tree owner must match user |
| notification_outbox P1 | id, reminder_id FK cascade, dedupe_key unique, status, attempt_count, next_attempt_at |

Enforce published revision belongs to same item with composite FK `(id,published_revision_id) -> content_revisions(item_id,id)`; publish transaction validates approved state and media rights. Use trigger or constrained service for same-owner references (reminders, media, trees); do not rely solely on UI. Store reference IDs and file hashes, not secrets in JSON. Add indexes on all frequent foreign keys, published content kind/locale, logs(tree_id,observed_at DESC), reminders(status,due_at), progress(user_id,updated_at), search text. Evaluate Sinhala search using Unicode normalization and substring/trigram indexing; do not assume English stemming handles Sinhala.

### Future schema boundaries (not migrated until approved)
F18 design_projects/design_versions; F19 corpus_chunks/embeddings/eval_runs; F20 posts/comments/reports/moderation_actions; F21 certificates/entitlements; F22 analysis_requests; F23 products/inventory_reservations/orders/order_items/payment_events; F24 sellers/disputes/payout_records; F25 devices/sensor_readings. Each requires separate data retention, policy and migration review.

## 7. API contracts
Public pages may query server-side use cases without exposing redundant APIs. JSON endpoints below are proposed. Standard error `{error:{code,message,requestId}}`; never return stack traces. Validate payloads, use cursor pagination and rate limits. Mutations require session + authorization; CSRF protection for cookie-backed requests. Idempotency for publish, completion, quiz submission and future payment events.

| Method/path | Contract / access |
|---|---|
| GET /api/v1/search?q=&locale=&cursor= | Published results title/excerpt/url, bounded query and limit |
| GET /api/v1/gallery?species=&style=&cursor= | Approved media derivative metadata only |
| GET /api/v1/trees/public/:slug | Approved snapshot, never raw private tree data |
| POST /api/v1/admin/content | Create item/draft; editor/admin; validate type/locale/slug |
| POST /api/v1/admin/content/:id/revisions | Create immutable revision; editor/admin |
| POST /api/v1/admin/revisions/:id/review | Decision + notes; assigned reviewer/admin |
| POST /api/v1/admin/content/:id/publish | revisionId; admin; 409 if not approved or stale |
| POST /api/v1/admin/content/:id/unpublish | Admin; audit + cache invalidation |
| POST /api/v1/admin/media | Validated upload; staff; derivative metadata |
| POST /api/v1/subscriptions | email + consentVersion; generic response, rate limit |
| POST /api/v1/subscriptions/unsubscribe | signed opaque token; idempotent |
| POST /api/v1/feedback | bounded message + optional item/contact; rate limit |
| PUT /api/v1/me/progress/:lessonId | status + revisionId; owner derived from session |
| POST /api/v1/me/notes | lessonId/body; owner; PATCH/DELETE by own ID |
| PUT/DELETE /api/v1/me/bookmarks/:lessonId | Idempotent owner toggle |
| POST /api/v1/me/quiz-attempts | quizId/answers/idempotency key; server grades |
| GET/POST /api/v1/me/trees | Owner collection / create; PATCH/DELETE /:id |
| POST /api/v1/me/trees/:id/logs | activity, timestamp, notes, costMinor; owner check |
| GET/POST /api/v1/me/reminders | Owner list/create; PATCH/DELETE /:id |
| GET /api/v1/me/export | Authorized downloadable export; no cache |
| DELETE /api/v1/me | Reauthentication, confirmation, queued purge and receipt |

HTTP 400/422 invalid input, 401 unauthenticated, 403 unauthorized (or 404 to avoid disclosing private existence), 404 missing, 409 conflict, 429 rate limited, 500 generic error.

## 8. Security and privacy controls
- RLS enabled on every exposed table. Anonymous reads through approved public projections only; never grant raw draft/revision/tree access. Public projection must be security-invoker where appropriate or tightly controlled server query returning whitelisted fields. Owner policies use auth.uid() = owner_id/user_id for SELECT/INSERT/UPDATE/DELETE; WITH CHECK prevents ownership changes. Test with real separate sessions.
- Staff role assignment is not client-editable profile metadata. Validate roles server-side; reviewer access limited to assigned revisions (add assignment record before multiple reviewers). Service role bypasses RLS: only server jobs with explicit authorization, never browser.
- Private storage buckets, signed short-lived URLs for authorized originals; public derivatives separate. Strip EXIF and GPS; re-encode raster files; reject SVG or sanitize through specialist pipeline; file signatures and limits. Deleting account also purges owned objects and derivatives subject to documented retention.
- CSP, secure session handling, CSRF, input length limits, output encoding, upload scanning where supported, dependency scanning, abuse limits, redacted logs. Threat model includes XSS in lessons, IDOR, role escalation, malicious uploads, spam and AI prompt injection.
- Proposed retention: unverified subscriptions 30 days; resolved feedback 180 days; operational logs 30 days; audit metadata 12 months; backups expire per verified provider policy. Publish actual policy and review applicable law before launch. Account deletion removes active private data; backup expiration disclosed; do not retain unnecessary location data.

## 9. Deployment, observability and quality
Local → preview/staging → production with separate databases and credentials; protected main branch; CI lint/typecheck/unit/integration/E2E, build and dependency audit. Apply versioned migrations to staging first; backup production before destructive changes; prefer expand/migrate/contract; rollback app to compatible artifact, restore data only with deliberate approval. Public caching invalidation after publish; private Cache-Control no-store. Use structured logs with request IDs, uptime and error-rate monitoring, storage/budget alerts and synthetic public smoke tests. Test mobile performance, keyboard interaction, Sinhala rendering and accessibility. Backup and restore drill before P1 (N06). Runbook: detect → contain → preserve minimal evidence → recover → notify as appropriate → retrospective.

## 10. AI extension design (F19/F22)
Separate optional service with reviewed corpus ingestion, versioned chunks, embeddings, retrieval, source citation and response policy. Do not include private tree photos or notes in corpus without explicit consent. Set cost caps, timeout and abstention path. Fixed evaluation set of at least 30 reviewed questions covering local species, unsupported queries, unsafe actions and prompt injection. Proposed beta gate: no high-risk unsupported advice, ≥90% valid cited source links on answered evaluation items, human review of answers and recorded latency/cost. These are proposed thresholds, not proven model performance. No autonomous pruning or watering actions. F22 image triage requires separate labeled validation and uncertainty evaluation.
