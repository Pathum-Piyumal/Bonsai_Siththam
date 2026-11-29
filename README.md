# Roots of Ceylon

Roots of Ceylon is a Sinhala-first tropical bonsai education project. The current app provides a small public page that verifies the application scaffold runs locally.

## Local development

Install Node.js 22 or newer and use the bundled npm. From the project root, install the locked dependencies and start the development server.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open `http://localhost:3000`. The page displays the Roots of Ceylon heading and a short Sinhala introduction. Edit `app/page.tsx` and save to preview a change. Press Ctrl+C to stop the server. On macOS and Linux, use `npm` in place of `npm.cmd`.

## Production build

```powershell
npm.cmd run build
npm.cmd start
```

The build performs TypeScript checks and writes the production output to `.next/`. The start command serves that output on `http://localhost:3000`. Stop the development server first if it is using that port.

The scaffold needs no environment variables or external services. Use [the environment example](.env.example) for placeholders when adding a service, and keep local values in `.env.local`.

## Project documents

- [Project baseline](docs/project-baseline.md)
- [Architecture](05-software-architecture-database-design.md)
- [Roadmap and task progress](06-development-roadmap-engineering-backlog.md#task-progress)
- [Learning reports](docs/learning/README.md)
