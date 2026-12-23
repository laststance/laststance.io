# Repository Guidelines

## Project Structure & Module Organization

- Pages live under `src/app/[locale]`; `src/proxy.ts` picks `en` or `ja` from Accept-Language and rewrites there, so URLs never change. `api/`, `feed.xml`, and `sitemap.ts` stay at the top of `src/app`.
- Adding or changing UI copy: read the README "i18n" section first.
- `src/components` contains reusable components grouped by feature (e.g., `Header`, `Spacer`), while `src/lib` and `src/hooks` contain shared utilities and hooks.
- Page content (MDX, images) lives in `src/images`, `public`, and `typography.js`; keep them aligned when adding visuals.
- Integration helpers and blog tooling live in `scripts/`; end-to-end specs live in `e2e/`, and unit tests sit beside their source as `*.test.ts[x]`.

## Build, Test, and Development Commands

- `pnpm dev` starts the Next.js dev server with Turbopack; use `pnpm dev:network` for LAN testing.
- `pnpm build` creates the production bundle; follow with `pnpm start` to verify the build locally.
- `pnpm lint` and `pnpm lint:fix` enforce ESLint rules, while `pnpm prettier` handles one-off formatting sweeps.
- `pnpm test` runs the Vitest suite; `pnpm test:storybook` exercises Storybook stories, and `pnpm test:watch` supports rapid TDD cycles.
- `pnpm playwright` runs browser e2e checks defined in `e2e/*.spec.ts`; use `pnpm storybook` for manual visual review.
- `node scripts/verify-locale.mjs <url>` checks Japanese/English negotiation on a running deployment; CI runs it after every Vercel deploy.

## Coding Style & Naming Conventions

- Prettier (see `prettier.config.js`) manages 2-space indentation, single quotes, and Tailwind class sorting; commit after formatting.
- TypeScript-first code: prefer `PascalCase` component files in `src/components`, `camelCase` utilities in `src/lib`, and route directories in `kebab-case` under `src/app`.
- Favor functional React components with explicit return types; co-locate styles via Tailwind utility classes, avoiding ad-hoc CSS files.
- Keep environment parsing centralized in `src/env.mjs` using Zod schemas before touching `process.env`.

## Testing Guidelines

- Write unit tests with Vitest + Testing Library; mimic examples in `src/components/Header/ThemeToggle.test.tsx` and keep filenames `${name}.test.tsx`.
- Reuse `setupTests.ts` for shared mocks.
- Scope e2e scenarios per route; run `pnpm playwright:headed` when debugging UI states. Specs run as an `en-US` browser; Japanese-browser scenarios go in `e2e/i18n.spec.ts`.
- Aim to update or create Storybook stories alongside component changes so `pnpm test:storybook` covers new surfaces.
- Visual diffs: each e2e workflow sets an `Argos (<device>)` commit status and uploads an `argos-result-<device>` artifact (build plus snapshots needing review); read it with `gh run download <run-id> -n argos-result-chrome`.

## Commit & Pull Request Guidelines

- Follow conventional commits (`type(scope): summary`), mirroring history (`chore(deps)`, `feat(app): ...`); reference issue IDs when available.
- Each PR should outline the change, testing performed, and any environment toggles; attach screenshots or recordings for UI-impacting work.
- Keep diffs focused—split unrelated changes—and ensure lint, tests, and type checks pass before requesting review.
- Tag reviewers familiar with the affected area and note any follow-up tasks or post-deploy toggles in the PR description.

## Cursor Cloud specific instructions

- **Dev server**: `pnpm dev` runs on port 3939 (not the default 3000). Access at `http://localhost:3939`.
- **Build**: `pnpm build` uses `--webpack` flag. The GitHub feed fetch may show `AbortError` for pages beyond available data during static generation — this is expected and non-blocking.
- **Env vars**: `PERSONAL_ACCESS_TOKEN` and `NEXT_PUBLIC_SITE_URL` are optional (see `src/env.mjs`). The site works without them — GitHub activity feed degrades gracefully.
- **E2E tests**: Per the user's rules, Playwright requires a production build first: `pnpm build && pnpm exec playwright test --reporter=list`. Browsers must be installed via `npx playwright install --with-deps` before first run.
- **Storybook**: Runs on port 6066 via `pnpm storybook`. Storybook tests use a separate vitest config: `pnpm test:storybook`.
- **Pre-commit hook**: Husky runs `lint-staged` (Prettier) on commit. This is already set up via the `husky` devDependency.
- See `package.json` scripts and the README for all standard commands.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
