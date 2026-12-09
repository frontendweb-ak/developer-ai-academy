# Application Foundation

## Current implementation

The application foundation is a single Next.js App Router application using React and TypeScript.

### Runtime and tooling

- Node.js 20.9 or later.
- pnpm as the package manager.
- Next.js 16.5.1.
- React 19.2.0.
- TypeScript 5.9.3 with strict checking.
- Tailwind CSS 4.3.3 through its PostCSS integration.
- ESLint with the Next.js recommended configurations.

Versions are pinned in `package.json`. Review security updates deliberately and commit the generated pnpm lockfile after installing dependencies.

## Source layout

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
```

The initial source tree is intentionally small. Do not create placeholder feature modules or generic abstraction layers before a real feature is implemented.

As product capabilities are added, organize code by feature/domain rather than creating large global folders of unrelated components, hooks, and utilities.

## Local setup

1. Install Node.js 20.9 or later.
2. Enable or install pnpm.
3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Start the development server:

   ```bash
   pnpm dev
   ```

5. Open `http://localhost:3000`.

## Validation commands

```bash
pnpm typecheck
pnpm lint
pnpm build
```

Run these after dependency installation. A successful GitHub file write does not mean these commands have been executed.

## Deliberately not included yet

- Database or Prisma.
- Authentication.
- UI component library initialization.
- State management library.
- API client or data-fetching library.
- AI provider SDK.
- Testing framework.
- Monorepo tooling.

Add each only when the first vertical slice needs it. The next implementation step should define the initial application shell and the first learner-facing workflow, not add infrastructure speculatively.
