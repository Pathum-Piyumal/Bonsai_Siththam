# E01-T02 · Project scaffold

## 01 — Chunk summary and progress

**Complete.** This M1 Foundation task turns [the architecture baseline](../project-baseline.md) into a runnable Next.js project. Before this task, the repository contained planning documents. Now it has a root page, exact package versions and local setup commands. E01-T01 established the choices this task uses. E01-T03 will add automated quality gates around this scaffold.

| Acceptance item | Evidence |
|---|---|
| Project-local Git | The Git root resolves to the Bonsai Siththam folder. |
| Next.js with strict TypeScript | `app/layout.tsx`, `app/page.tsx` and `tsconfig.json` define the root document, root route and compiler settings. |
| Package lock | `package.json` declares direct dependencies and `package-lock.json` records the resolved dependency tree. |
| Environment example and setup guide | [The root README](../../README.md) documents Windows commands. `.env.example` explains the scaffold's empty environment, and `.gitignore` covers local values. |
| Fresh Git clone builds | See the checks in §10. |

## 02 — Concepts and prerequisites learned

- **File-system routing** maps a folder structure to addresses. Think of a folder as a street and its page file as the front door. `app/page.tsx` serves `/`. A common mistake is to create a component inside `app/` and expect a URL to appear. A route needs a special entry file, such as `page.tsx`.
- **React components and JSX** let you describe a user interface with functions. JSX is the tag syntax inside JavaScript or TypeScript. `HomePage` returns a heading and a paragraph. The `.tsx` extension tells TypeScript to accept JSX.
- **A layout** wraps the page content. `RootLayout` receives the rendered page as `children` and places it inside `<body>`. The root layout is where Next.js expects the document-level `<html>` and `<body>` elements.
- **A manifest and a lockfile** work together. `package.json` is the project's list of direct requirements and commands. The lockfile is the complete installation recipe, including packages brought in by other packages. Commit both whenever dependency changes affect both. Use `npm ci` to reproduce the recipe.
- **Strict type checking** catches invalid uses of values before the app runs. For example, TypeScript detects an attempt to call a string as though it were a function. In this scaffold, the `Metadata` and `ReactNode` types describe values used by the layout.

## 03 — Technologies, packages and dependencies

Versions below come from the exact pins in `package.json` and their resolved entries in `package-lock.json`. All npm packages in the table are direct third-party dependencies.

| Package / technology | Actual version or declared constraint | Status | Why it is used | Where it is used |
|---|---|---|---|---|
| Node.js and npm | Node 22.21.0 and npm 11.7.0 used locally. Manifest requires Node ≥22.0.0. | Existing tools | Run Next.js and install dependencies | Local commands and build |
| Next.js | 16.4.6 | New runtime dependency | Discovers routes, renders them and serves the build | `app/` and npm scripts |
| React | 19.3.1 | New runtime dependency | Defines components and provides the JSX runtime | `HomePage` and `RootLayout` |
| React DOM | 19.3.1 | New runtime dependency | Bridges React components to the browser document | Used by Next.js to render the app |
| TypeScript | 5.9.3 | New development dependency | Checks component and configuration types | `tsconfig.json` and the build |
| `@types/node` | 22.20.7 | New development dependency | Describes Node APIs for type checking | TypeScript tooling |
| `@types/react` and `@types/react-dom` | 19.3.3 and 19.3.0 | New development dependencies | Supply the type declarations for React and React DOM | JSX and React types in editor and build |

Next.js also resolves platform-specific build tooling, including optional SWC binaries. npm selects the appropriate binaries when it installs from the lockfile. The scaffold uses npm because it was already available and creates the required lockfile. Implementation followed the documented App Router file conventions and Next.js support policy. [Next.js installation](https://nextjs.org/docs/app/getting-started/installation) · [Layouts and pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) · [Next.js support policy](https://nextjs.org/support-policy)

## 04 — Architecture and design decisions

The implemented layer is the App Router entry point. `app/page.tsx` owns the route content and `app/layout.tsx` owns shared document metadata and structure. ADR-001 calls for a modular monolith, one deployable app with internal module boundaries. This scaffold gives those future modules an entry point. The locale routes, navigation and design tokens described in the planning documents belong to later tasks. The root page is sufficient to prove the toolchain and serve Sinhala text.

## 05 — Files and responsibilities

```text
.
├── app/
│   ├── layout.tsx       NEW
│   └── page.tsx         NEW
├── .env.example         NEW
├── .gitignore           NEW
├── package.json         NEW
├── package-lock.json    NEW
├── tsconfig.json        NEW
├── README.md            NEW
├── 05-software-architecture-database-design.md  RELATED
├── 06-development-roadmap-engineering-backlog.md MODIFIED
└── docs/
    └── learning/
        ├── README.md                       MODIFIED
        └── E01-T02-project-scaffold.md      NEW
```

| Files | Change status | Responsibility and relationship |
|---|---|---|
| `app/layout.tsx`, `app/page.tsx` | New | Next.js discovers these files. The layout wraps the page at `/`. |
| `package.json`, `package-lock.json` | New | npm uses the manifest and lockfile for commands and reproducible installs. |
| `tsconfig.json` | New | TypeScript checks the app and includes Next.js-generated route declarations. |
| `.env.example`, `.gitignore` | New | Explain local configuration and keep local values and generated files outside commits. |
| `README.md` | New | Documents setup and links the roadmap and architecture. |
| ROC-05 | Related | Its architecture decision provides the stack and directory conventions. |
| ROC-06, `docs/learning/README.md` | Modified | Links implementation evidence and the learning report. |
| `docs/learning/E01-T02-project-scaffold.md` | New | Explains the changes and verification. |

## 06 — Code walkthrough

In `app/page.tsx`, Next.js runs the default-exported `HomePage` for the root route. It takes no input and returns a semantic `<main>` containing the brand and introduction.

```tsx
<main>
  <h1 lang="en">Roots of Ceylon</h1>
  <p>සිංහලෙන් බොන්සායි කලාව ඉගෙන ගන්න.</p>
</main>
```

The document-level language is Sinhala (language code `si`). The heading declares English for the brand text so assistive software can switch pronunciation.

In `app/layout.tsx`, the root layout receives a `ReactNode`. That type describes renderable React content such as the home page. The brace syntax in the parameter pulls `children` out of the object passed to the function.

```tsx
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="si">
      <body>{children}</body>
    </html>
  );
}
```

The layout also exports `metadata` with a page title and a Sinhala description. Next.js converts that object to tags in the document head. The `import type` statements make the type names available to the compiler without adding runtime imports.

In `tsconfig.json`, `strict` enables stricter checks, `noEmit` leaves production compilation to Next.js, and `jsx: "react-jsx"` enables the modern JSX transform. `allowJs: false` keeps the project source in TypeScript, and `resolveJsonModule` lets TypeScript understand imports from JSON files. The `include` patterns allow the compiler to read app source and generated route types. `skipLibCheck` skips rechecking declaration files from dependencies while preserving checks of the project's source.

## 07 — File relationships and execution flow

1. Run `npm.cmd run build`. npm looks up the `build` script in `package.json`. Next.js discovers the route and layout, validates types and pre-renders the static root page into `.next/`.
2. Run `npm.cmd start`. Next.js serves the output of that build.
3. A browser requests `GET /`. It receives an HTTP 200 document with Sinhala as the document language, the brand as the title, and the page inside the root layout.
4. A browser requests an unregistered URL. Next.js returns HTTP 404 using its built-in behavior.

```mermaid
sequenceDiagram
    participant Browser
    participant Server as Next.js production server
    participant Build as .next production output
    Browser->>Server: GET /
    Server->>Build: Read pre-rendered root route
    Build-->>Server: Document from RootLayout and HomePage
    Server-->>Browser: HTTP 200 and HTML
```

Architecture describes where responsibilities live. The sequence above shows the order in which a request reaches and returns from the running system.

## 08 — Engineering best practices and patterns

- **Separation of concerns.** The page owns route content and the layout owns document-wide settings. A future page can share metadata defaults and document structure through the layout.
- **Reproducible installation.** The package lock lets a clean clone use the resolved versions verified here. `npm ci` fails if the manifest and lock disagree, which exposes an incomplete dependency change.
- **Configuration hygiene.** `.env.example` can be committed while `.env.local` and other environment variants are ignored. These Git patterns prevent routine staging mistakes. They cannot remove a secret from history after it has been committed.

## 09 — Data, configuration, APIs and state

The root route has a static heading and introduction. It can be built and served without a database, API credentials, or an environment file. `.env.example` is an empty template with comments because none of the scaffold's source reads a setting. When a service is introduced, document placeholders in the template and place real local values in `.env.local`.

## 10 — Testing, quality assurance and verification

| Check | Command or method | What it verifies | Actual result |
|---|---|---|---|
| Lockfile and install | `npm.cmd install --offline=false`, plus a Node check of the manifest and lock entries | All seven direct packages resolve to the declared pins | Passed. Lockfile format 3. npm reported zero known vulnerabilities at install time. |
| Git ignore rules | `git check-ignore --no-index` | Local environment files and generated output are ignored. The template can be committed. | Passed |
| Clean clone and build | `git clone --no-local`, `npm.cmd ci --offline=false --prefer-offline`, `npm.cmd run build` | Committed scaffold `64a7794` installs and builds with no local files or settings | Passed. `/` was pre-rendered and Git status stayed clean. |
| Standalone TypeScript | `node_modules/.bin/tsc.cmd --noEmit` in the clone | Checks project types without emitting JavaScript | Passed |
| Production HTTP smoke checks | Next.js production server on loopback and PowerShell `Invoke-WebRequest` | Verifies that `/` contains the expected title, metadata, heading and Sinhala text, and an unknown route is rejected | Passed. `/` returned 200 and the unknown route returned 404. |
| Documentation consistency | Node assertions on Markdown links and headings | Checks setup and evidence links, report sections and roadmap status | Passed. 14 local links and all 15 report sections. |
| Review and whitespace | File review and `git diff --cached --check` | Changes fit the scope and introduce no whitespace errors | Passed |

Both the in-place build and fresh-clone build reported an unrelated parent-directory lockfile and selected the project-local lockfile. The first HTTP-check script stopped before making requests because it used a reserved PowerShell variable name. The corrected repeat is the smoke test reported above. ESLint, unit tests, browser automation and CI were not run because E01-T03 introduces them. The HTTP smoke check verifies the document response. Visual appearance and assistive software behavior were not inspected in a browser.

## 11 — Run, reproduce and debug it myself

In PowerShell at the project root, run:

```powershell
node --version
npm.cmd ci
npm.cmd run dev
```

Open `http://localhost:3000`. Expect the Roots of Ceylon heading and a Sinhala sentence. Edit the paragraph in `app/page.tsx` and save to see how the development server reloads the route. If the port is occupied, run `npm.cmd run dev -- --port 3001` and use port 3001 in the browser. If an install complains that the manifest and lockfile disagree, check the Git diff for the two package files before regenerating the lockfile. Stop the development server with Ctrl+C before running the production commands from [README.md](../../README.md).

## 12 — Knowledge recap and memory map

`package.json + package-lock.json → npm ci → Next.js build → .next/ → HTTP response`

`app/page.tsx → RootLayout children → browser document`

Be ready to explain why a root layout needs `children`, how `app/page.tsx` becomes `/`, and how a manifest differs from a lockfile. **Pre-rendering** means creating the page output ahead of requests so the server can serve the prepared result.

## 13 — Active learning exercises

- **Beginner.** In a practice branch, edit the page paragraph and the metadata description separately. Confirm that only the paragraph edit changes the visible body text.
- **Intermediate.** In a practice branch, add `app/sandbox/page.tsx` with a simple heading. Visit `/sandbox` and inspect the document to see both the new page and the root layout.

## 14 — Knowledge check and interview preparation

1. What file defines `/`? `app/page.tsx`.
2. Where does the Sinhala document language come from? `<html lang="si">` in `app/layout.tsx`.
3. Why use `npm ci` in a clean clone? It installs the locked tree and checks that the lockfile agrees with the manifest.
4. Why does `.env.example` contain only comments? The scaffold has no runtime settings yet.

**Interview question.** How did you verify that another developer could build the project? I installed from the committed lockfile in a fresh clone, built the production output, ran the server, and checked the HTTP responses for the root and a missing route.

## 15 — Documentation and next chunk

Updated the root setup guide, the roadmap and the learning index. The next chunk is **E01-T03 — Quality checks and continuous integration (CI)**. It will add repeatable lint and type-check commands, Vitest for unit tests, Playwright for browser tests, and a CI workflow to run them.
