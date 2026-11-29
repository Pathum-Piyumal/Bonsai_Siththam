# Roots of Ceylon project baseline

**E01-T01 · M1 Foundation · 2026-11-29**

Decision owner for future revisions is the founder. The six ROC documents remain the source for detailed requirements.

| Decision | Working baseline | Revisit when |
|---|---|---|
| BL-01 · Release scope | P0 is the Sinhala-first public release for Sri Lankan bonsai beginners. Deliver F01–F09, including a reviewed lesson subset, public gallery, founder tree journey, journal, editorial publishing, discovery, newsletter and feedback. Reading stays open to visitors without an account. | The founder reviews discovery and usability evidence or changes the release scope. See [ROC-01 validation](../01-product-vision-business-strategy.md#4-opportunity-and-validation), [ROC-02 scope](../02-product-requirements.md#3-scope-and-functional-requirements) and [ROC-03 stories](../03-feature-catalogue-user-stories.md#2-public-experience-p0). |
| BL-02 · Brand | Use **Roots of Ceylon** as the provisional parent name. Keep the names Bonsai Mastery Academy, My Bonsai Journey and Bonsai Lab for their respective areas. Brand clearance, domain selection and any relationship to the workspace name or supplied logo remain open. | The founder selects a public name or prepares to acquire a domain or publish branding. See [ROC-01 positioning](../01-product-vision-business-strategy.md#2-vision-mission-and-positioning) and [ROC-04 design intent](../04-ui-ux-design-system-wireframes.md#1-design-intent). |
| BL-03 · Budget | Plan around up to **LKR 5,000 per month** in digital operating costs, excluding plant purchases. The founder may reduce the cap to zero. Review hosting, storage, domain and email costs against the cap before adopting a paid service or committing to production terms. | The founder reviews costs monthly or a new service changes the expected spend. See [ROC-01 financial discipline](../01-product-vision-business-strategy.md#7-financial-discipline). |

## Architecture decision records

An architecture decision record (ADR) preserves a design choice and its rationale. Adopt ADR-001 through ADR-007 from the [ROC-05 architecture decision table](../05-software-architecture-database-design.md#1-architecture-decisions) as the starting design for implementation. ROC-05 carries the canonical rationale and trade-offs.

| ADR | Practical implication for delivery |
|---|---|
| ADR-001 | Start E01-T02 with a single Next.js application written in TypeScript. Organize it into modules as features arrive. |
| ADR-002 | Plan for PostgreSQL with Supabase authentication and storage. Confirm versions and service terms when selecting them for setup and production. |
| ADR-003 | Preserve source lesson revisions. Review and sanitize imported content, with a separate runtime for approved interactive legacy lessons that need scripts. |
| ADR-004 | Use cached public pages where suitable. Refresh them on publication and serve private responses without shared caching. |
| ADR-005 | Start in Sinhala and give content a stable identity across locales so translations can share the same lesson identity. |
| ADR-006 | Keep learner accounts and tracking in P1. Revisit AI and commerce at their later roadmap gates. |
| ADR-007 | Keep private records and original uploads private by default. Enforce access through server authorization and database row-level security. |

Revisit the design when import findings, measured behavior, security requirements or operating costs justify a change. Record the evidence, people affected and implementation consequence before changing the plan.

## Remaining release decisions

The [ROC-02 release criteria](../02-product-requirements.md#7-release-criteria) still govern launch. The lesson inventory, asset rights, editorial reviewer availability, public brand clearance and production service terms need evidence as their corresponding tasks approach. The [ROC-06 backlog](../06-development-roadmap-engineering-backlog.md#3-engineering-backlog) defines the order of work.
