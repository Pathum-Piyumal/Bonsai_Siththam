# Roots of Ceylon | Feature catalogue and user stories

**ROC-03 · v1.0 · 2026-11-24 · Proposed · Owner: Product owner / technical lead**

## 1. Backlog conventions
F01–F25 match ROC-02. Story IDs are Fxx-Syy; all acceptance checks apply in addition to N01–N10. P0 launch, P1 growth, P2 experimental, P3 future. Estimates are intentionally deferred to task planning; stories may be split without renumbering existing IDs. All stories start Proposed, not implemented. Each acceptance statement is a testable expected result. Negative paths are mandatory. A story is done only when implementation, tests, documentation and acceptance evidence are reviewed.

## 2. Public experience (P0)
| Story | As a… I want… so that… | Acceptance criteria |
|---|---|---|
| F01-S01 | Visitor, navigate a clear homepage to find learning and trees | Academy, gallery, journey and blog visible; links work; 320px layout has no horizontal overflow |
| F01-S02 | Visitor, access about/contact/privacy and error pages to understand the site | Contact and privacy linked from footer; unknown path returns 404 with home link; keyboard reachable |
| F02-S01 | Learner, browse modules and lessons to choose my starting point | Ordered published list shows language, level, duration when known; draft routes return 404 |
| F02-S02 | Learner, read existing HTML to preserve diagrams and exercises | Import fixture renders text, images and approved interactive behavior; missing asset produces fallback; untrusted script cannot access parent/session |
| F02-S03 | Learner, move between lessons to follow the curriculum | Previous/next follows published sequence; first/last boundaries correct; direct URL and refresh work |
| F03-S01 | Learner, search terminology in Sinhala or English to locate guidance | Search returns title/excerpt/link for published content; no-result state suggests browse; unpublished content absent |
| F03-S02 | Learner, check glossary and references to understand and verify facts | Term links and sources visible; review status and last updated date truthful; broken references flagged in editorial check |
| F04-S01 | Visitor, filter photographs to explore styles/species | Filters combine consistently; clear filters resets; empty results explained; image cards have alt/caption |
| F04-S02 | Visitor, open a photograph to inspect details | Keyboard-accessible dialog; Escape closes; focus restored; credit/license shown; no private image appears |
| F05-S01 | Visitor, view a founder tree profile to follow growth | Species or unknown, acquisition date precision, intended style and published logs shown; newest/oldest ordering works |
| F05-S02 | Visitor, compare two dated photos to understand change | Images belong to same tree; dates visible; slider has keyboard alternative; no invented growth inference |
| F06-S01 | Reader, browse and read articles to learn from experience | Published categories, author, date, related content and stable slug; draft inaccessible |
| F07-S01 | Admin, create/revise content to publish without code edits | Authenticated admin only; validation errors retain draft; revisions preserve prior published version |
| F07-S02 | Reviewer, record findings to prevent harmful or inaccurate advice | Assigned revision accessible; review decision and attribution recorded; unapproved revision cannot publish |
| F07-S03 | Admin, upload media to attach lawful photographs | Size/type/signature checks; image re-encoded with GPS stripped; ownership and alt required; invalid file rejected |
| F07-S04 | Admin, publish/unpublish content to manage corrections | Approval enforced; changes refresh search/sitemap/cache; audit records actor/time/action; unpublished route returns 404 |
| F08-S01 | Visitor, discover shareable pages via search engines | Unique title/description/canonical; published URLs only in sitemap; correct language tags; social preview |
| F08-S02 | Founder, view aggregate traffic to evaluate engagement | Events defined and consent applied where needed; no email, notes or raw private query sent; test events validated |
| F09-S01 | Visitor, subscribe and unsubscribe to receive only desired updates | Explicit consent and confirmation; duplicate request harmless; unsubscribe works without login; no address exposure |
| F09-S02 | Visitor, report a lesson error to improve accuracy | Valid message accepted; rate limit blocks spam; generic receipt; private feedback visible only to authorized admin |

## 3. Learning and cultivation (P1)
| Story | As a… I want… so that… | Acceptance criteria |
|---|---|---|
| F10-S01 | Learner, sign in and recover access to keep records | Verified identity; expired links fail safely; logout clears session; private routes enforce auth server-side |
| F10-S02 | Learner, export or delete my account to control data | Export includes owned records; confirmation required for deletion; documented retention exceptions; other users unaffected |
| F11-S01 | Learner, mark lessons complete and resume to track study | Idempotent completion; counts reflect published curriculum; resume latest lesson; versions preserved |
| F11-S02 | Learner, save bookmarks and notes to revisit ideas | Create/edit/delete owned notes; bookmark toggle idempotent; second account denied read/write |
| F12-S01 | Learner, attempt a quiz to check comprehension | Server grades versioned questions; score and explanations shown; retries supported; invalid answers rejected |
| F12-S02 | Learner, record a practical assignment to apply knowledge | Instructions and observation checklist visible; private completion record saved; no claim of verified practical expertise |
| F13-S01 | Visitor, browse species by climate and traits to identify candidates | Filters show reviewed profiles only; unknown values explicitly shown; citations and scientific names present |
| F13-S02 | Visitor, read a species profile to understand care | Light, water, substrate, propagation, risk and zone caveats present; no universal watering interval |
| F14-S01 | Learner, register and edit my private tree to track a collection | Owner only; species may be unknown; dates/measurements validated; delete confirmed |
| F14-S02 | Learner, log work, photos and expenses to learn from outcomes | Dated activities and LKR costs saved; image private; timeline sorted; invalid negatives rejected |
| F14-S03 | Learner, export tree records to avoid lock-in | Authorized JSON/CSV and media manifest; correct ownership; no other account records |
| F15-S01 | Learner, schedule an observation to remember care checks | User selects date/time and timezone; edit/cancel works; no default watering prescription |
| F15-S02 | Learner, opt into notifications to manage reminders | Opt-in and unsubscribe honored; retries deduplicated; delivery failures visible; no sensitive text in logs |
| F16-S01 | Visitor, calculate soil component volumes to plan purchases | Ratios sum to 100%; positive volume; outputs sum within rounding; labeled non-prescriptive |
| F16-S02 | Grower, calculate expenses to understand cost | Quantity and unit-cost validation; integer minor-unit arithmetic; currency clear; editable rows |
| F16-S03 | Beginner, compare candidate species and pot dimensions to plan | Inputs and reasoning visible; unsuitable/unknown outcomes allowed; pot tool labeled aesthetic planning not root safety advice |
| F17-S01 | Visitor, change language to read available translations | Locale-specific URLs and lang attributes; translated counterpart link; absent translation visibly labeled; no automatic inaccurate publication |

## 4. Community and advanced learning (P2)
| Story | As a… I want… so that… | Acceptance criteria |
|---|---|---|
| F18-S01 | Grower, upload a tree image and annotate a design to explore options | Private image, undo/redo, branch marks, export and delete; clear conceptual-only disclaimer |
| F18-S02 | Grower, compare saved pot/foliage concepts to choose an idea | Multiple named versions; original preserved; no claim of biologically safe result |
| F19-S01 | Learner, ask a question with source-linked answers to learn | Retrieves approved versioned sources; links resolve; abstains when evidence insufficient; rejects injected corpus instructions |
| F19-S02 | Admin, evaluate assistant quality to prevent unsafe advice | Fixed eval set includes ambiguous species, irreversible actions and unsupported requests; costs logged without private inputs; release gate met |
| F20-S01 | Member, publish an opt-in tree collection or discussion to share progress | Private by default; explicit consent; edit/delete and report controls; hidden content inaccessible |
| F20-S02 | Moderator, process reports to maintain safety | Queue, reason, action and audit; reporter identity protected; appeal path documented |
| F21-S01 | Learner, receive a completion record to celebrate learning | Verified completion criteria; unique record; clearly not accredited qualification; revocation supported |
| F21-S02 | Customer, access paid resources to support the academy | Sandbox payment and entitlement checks; refund policy; no paywall on essential free care content; requires commerce gate |

## 5. Future commercial and technical features (P3)
| Story | As a… I want… so that… | Acceptance criteria |
|---|---|---|
| F22-S01 | Grower, submit an image for tentative species/health suggestions | Consent, deletion, top candidates with uncertainty; no definitive diagnosis or irreversible treatment advice; low confidence abstains |
| F23-S01 | Customer, browse accurate products and buy available stock | Product provenance/condition/price visible; stock reservation atomic; payment verified server-side; duplicate webhook harmless |
| F23-S02 | Admin, fulfill/refund orders to provide reliable service | Status transitions validated; tracking/refund records; inventory reconciliation; customer privacy protected |
| F24-S01 | Seller, apply and list approved stock to reach buyers | Verification before listing; provenance review; seller can access own listings only |
| F24-S02 | Customer, report disputes to resolve problems | Case tracking, moderation evidence, payout hold/release policy and audited actions; legal and operational gate required |
| F25-S01 | Grower, view readings from my device to observe soil trends | Device authentication; calibrated units, timestamps and stale-data warnings; owner isolation; manual observation encouraged |

## 6. Cross-cutting quality stories
| ID | Story / acceptance |
|---|---|
| Q01 | As a keyboard-only learner, complete navigation, lesson, gallery and forms without mouse; manual audit and automated axe checks pass (N01). |
| Q02 | As a mobile visitor, load key pages on constrained network; measure N02 lab baseline and record field monitoring plan. |
| Q03 | As an owner, be protected from other accounts accessing my data; integration tests cover anonymous, owner, other owner and admin (N04/N05). |
| Q04 | As an operator, restore service after data loss; documented restore drill meets N06 target or release is blocked. |
| Q05 | As a maintainer, reproduce builds from clean clone; CI passes, migration and rollback evidence recorded (N07/N10). |
| Q06 | As a Sinhala reader, see readable typography, Unicode search and correct language semantics (N08). |
| Q07 | As a user, control my data and consent; export/deletion, opt-out and retention tests pass (N09). |

## 7. Test design examples
- F02-S02: Given approved lesson with image, scoped CSS and quiz script, when opened on mobile, then text and assets render, quiz works if supported, and script cannot read parent cookies. Repeat with broken asset and malicious script fixture.
- F07-S04: Given approved revision and current published revision, when an authorized admin publishes, then new revision becomes visible and audit is appended. Given draft revision or non-admin, then reject without changing public revision.
- F14-S02: Given two users with trees, when B requests A's log ID through API or database client, then deny and do not disclose photo URL.
- F19-S01: Given a question asking for a dangerous pruning instruction with no source, then assistant states uncertainty and suggests an appropriate qualified review rather than inventing a procedure.

## 8. Change control
New stories require feature ID, priority, persona, outcome, acceptance checks, dependencies and risk. Product owner decides priority; technical owner checks effort and architecture; reviewer checks horticultural risk. Link delivery tasks and evidence in ROC-06. Do not silently mark deferred work complete.
