# E01-T01 · Confirm the project baseline

## 01 — Chunk summary and progress

Status: **Complete.** This M1 Foundation task consolidated the project’s existing proposals into a working baseline before the first application scaffold. A contributor previously had to read across six proposed documents to determine which decisions to carry forward. [The baseline](../project-baseline.md) gives that contributor one starting point and links back to the detailed sources.

| Acceptance item | Evidence |
|---|---|
| Confirm first-release scope | BL-01 records the Sinhala-first public release, the F01–F09 feature range and open access to reviewed lessons. |
| Confirm provisional brand | BL-02 records Roots of Ceylon as the working parent name. Public brand clearance and the relationship of the supplied logo to that name remain open. |
| Confirm the planning budget | BL-03 carries forward the LKR 5,000 monthly digital operations cap from ROC-01. Service selection and actual costs remain open. |
| Record architecture choices | The baseline links to ROC-05 for all seven architecture decisions and explains how they guide delivery. |
| Commit the baseline | The project-local Git baseline contains the planning documents, decision record, roadmap update and this report. See §10 for verification and §11 for inspection commands. |

## 02 — Concepts and prerequisites learned

- **Scope** sets the boundaries of a release. In this project, P0 is the priority group for public launch and M1 is the first delivery milestone. F01 is the public site shell feature, while E01-T01 is the first engineering task. One feature can need multiple tasks. Marking this task done leaves F01’s implementation to its later tasks.
- **A baseline** gives the project a reference point for future decisions. Think of it as the current edition of the plan. BL-03 records a spending ceiling and a trigger for reviewing it. A vendor price, contract or payment would require separate evidence.
- **An architecture decision record (ADR)** captures a choice and the reasoning behind it. ADR-001 selects a modular monolith, one deployable application arranged into smaller parts by responsibility. A future developer can read ROC-05 to understand why the project chose that shape before proposing separate deployable services.
- **A Git commit** is a named snapshot of staged files. The Git repository root decides which directory tree that snapshot belongs to. Run `git rev-parse --show-toplevel` before staging files in an unfamiliar workspace.

## 03 — Technologies, packages and dependencies

| Package / technology | Actual version or declared constraint | New / updated / existing | Why it is used | Where it is used |
|---|---|---|---|---|
| Markdown | Plain Markdown documents with tables | Existing format | Record decisions and link evidence for humans | Planning documents and learning reports |
| Git | 2.51.1.windows.1 from `git version` | Existing tool, new local repository | Preserve a reproducible snapshot of project documents | Project root |

No package dependencies were added or changed. Next.js, TypeScript, PostgreSQL and Supabase appear as planned technologies in ROC-05. The application manifest and package lockfile belong to E01-T02.

## 04 — Architecture and design decisions

The documentation records the proposed system architecture. ROC-02 defines what the product should do. ROC-05 places the future routes and user interface above application use cases and database or storage adapters. For example, ADR-007 calls for server authorization and row-level security, which restricts which database rows each caller can access. E01-T05 will begin implementing the database side of that design.

The baseline links to the canonical ADR table and adds delivery implications. Keeping the original rationale in one place reduces the chance that a change updates one copy while another goes stale. The project inherited the Git repository rooted at the user’s home directory, so local Git initialization moved into E01-T01 to support the required baseline commit. E01-T02 retains Git setup verification.

## 05 — Files and responsibilities

```text
.
├── 01-product-vision-business-strategy.md       RELATED
├── 02-product-requirements.md                   RELATED
├── 03-feature-catalogue-user-stories.md         RELATED
├── 04-ui-ux-design-system-wireframes.md         RELATED
├── 05-software-architecture-database-design.md  RELATED
├── 06-development-roadmap-engineering-backlog.md MODIFIED
└── docs/
    ├── project-baseline.md                      NEW
    └── learning/
        ├── README.md                            NEW
        └── E01-T01-project-baseline.md          NEW
```

| File path | Change status | Responsibility | Why changed or relevant | Related files |
|---|---|---|---|---|
| `06-development-roadmap-engineering-backlog.md` | Modified | Sequence tasks and track their state | Its Task progress table is the entry point for completion evidence | Baseline and report |
| `docs/project-baseline.md` | New | Record working decisions, their sources and revisit triggers | Carries decisions forward into implementation | ROC-01 to ROC-06 |
| `docs/learning/README.md` | New | Index learning reports by task | Gives a concise route into the documented work | This report |
| `docs/learning/E01-T01-project-baseline.md` | New | Explain and verify the task | Records decisions, evidence and reproduction steps | Baseline and roadmap |
| ROC-01 to ROC-05 | Related | Supply vision, requirements, feature stories, design and architecture | The baseline derives its decisions from these sources | Baseline |

## 06 — Code walkthrough

This is a documentation chunk. In `docs/project-baseline.md`, the architecture section starts with this text.

> An architecture decision record (ADR) preserves a design choice and its rationale.

The paragraph then points to the canonical table in ROC-05. The ADR-001 row translates its choice into a concrete next action, starting E01-T02 with a single Next.js application written in TypeScript. In the release table, BL-02 gives the provisional brand a revisit trigger so that a future domain purchase or publication can prompt brand review. The Task progress table in ROC-06 links the decision record and this report as evidence for E01-T01.

## 07 — File relationships and execution flow

1. Open ROC-06 and find **Task progress**. The E01-T01 row leads to the baseline.
2. In the baseline, follow BL-01 to ROC-02 to see the full F01–F09 scope. Follow BL-03 to ROC-01 to see the spending cap and its exclusions.
3. Follow ADR-001 to ROC-05 for the architecture choice. Return to ROC-06 to see E01-T02 apply it.
4. If a future service quote exceeds the cap, compare it with BL-03 and record the founder’s budget decision before committing to spend.

The planned architecture describes the structure of the future app. This walkthrough traces a maintainer’s actual use of today’s documents.

## 08 — Engineering best practices and patterns

- **Traceability** lets a maintainer verify why a task exists and where its acceptance evidence lives. ROC-06 links the completed task to BL-01–BL-03 and ADR-001–ADR-007 through the decision record.
- **Small changes** keep review focused. The roadmap diff covers the status entry and Git setup timing. Product requirements and the original design remain the references for implementation.
- **Reproducibility** starts with a project-local Git snapshot of the source and evidence files. The next chunk will establish reproducibility for application builds.

## 09 — Data, configuration, APIs and state

No application data, environment settings, database migrations or API contracts were implemented in this chunk. The roadmap tracks delivery status as Markdown.

## 10 — Testing, quality assurance and verification

| Check | Command or method | What it verifies | Actual result |
|---|---|---|---|
| Git isolation | `git rev-parse --show-toplevel` | Git operations resolve to this project directory | Passed |
| Source review and documentation consistency | PowerShell assertions for key decisions, task status, dependency and all seven ADR IDs | Decision record agrees with the source baseline and points to the next task | Passed |
| Local links and headings | PowerShell link and heading check across the roadmap and the three new Markdown files | Linked files and section targets exist | Passed, 15 links across four files |
| Whitespace and staged file scope | `git diff --cached --check` and `git diff --cached --name-only` | Checks whitespace and confirms the ten intended documentation files | Passed for changed and new documents. The full baseline check reports four existing Markdown hard breaks in ROC-01, ROC-02 and ROC-05, preserved as supplied. |

Application lint, type checks, builds and automated application tests were not run. The project has no application or test commands at this stage. The document checks establish internal consistency. Brand clearance, actual service costs and public release readiness require their own evidence.

## 11 — Run, reproduce and debug it myself

From the project folder in PowerShell, inspect the stored snapshot and its file list.

```powershell
git rev-parse --show-toplevel
git status --short --branch
git show --stat HEAD
```

Expect the Git root to end in `Desktop/Bonsai Siththam` and the baseline commit to list the original planning files alongside this chunk’s evidence. If a local Markdown link opens the wrong section, check its relative path from the file that contains the link and compare the fragment after `#` with the destination heading.

## 12 — Knowledge recap and memory map

`Product vision and requirements → working baseline → delivery tasks → evidence`

You should be able to explain why P0 describes launch scope, why an engineering task has its own acceptance evidence, and why a provisional brand and a budget ceiling can both be documented before launch decisions. **MVP** means minimum viable product, the first release that delivers the core user value.

## 13 — Active learning exercises

- **Beginner:** Follow E01-T01 → BL-01 → F01 in ROC-02 → F01-S01 in ROC-03. Identify which later task implements the homepage.
- **Intermediate:** In a practice branch, draft a revisit note for ADR-001. Describe what observed evidence would justify reconsidering a single deployable application and which files would need updating.

## 14 — Knowledge check and interview preparation

1. What does E01-T01 being done tell you? The working baseline is recorded and committed.
2. Why link to ROC-05 for ADRs? It preserves one canonical home for the rationale and trade-offs.
3. What do you check before staging files in a new workspace? Use `git rev-parse --show-toplevel` to confirm the repository root.
4. Is LKR 5,000 a vendor price? It is the monthly digital operating cost ceiling used for planning.

**Interview question.** Why did you choose a modular monolith for the first release? A single deployment suits the initial team and scope. Organizing it into modules gives the public site, publishing workflow and later features distinct responsibilities while keeping deployment and operations simple.

## 15 — Documentation and next chunk

Updated ROC-06 and created the [decision record](../project-baseline.md), [learning index](README.md), and this report. Open release decisions include brand clearance, lesson and asset rights, editorial reviewer availability and production service terms. The supplied logo stays in the workspace outside this documentation commit.

**Next chunk:** E01-T02, the project scaffold. It follows the baseline decisions and will cover Next.js with TypeScript, the package lockfile, an environment example with placeholders, setup instructions and a clean-clone build.
