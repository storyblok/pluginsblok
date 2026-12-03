# AGENTS.md

Rules for this repository that the code alone doesn't explain.

## Field plugins (`apps/field-plugins/*`)

- Each plugin must still work when copied out of the repository, with npm, Yarn or pnpm and no lockfile. So no `catalog:` or `workspace:` versions, no config that points outside the plugin folder, and the `deploy` script runs `npm run build`.
- Keep their dependency versions in line with the workspace (the catalog in `pnpm-workspace.yaml`), written out in each `package.json`. Only drift when it is an explicit decision, and list it below.
- When adding a new plugin, also add it to the `copied` job's matrix in `.github/workflows/field-type-examples.yml`, so CI checks it as a copy outside the repository. The `workspace` job picks up new plugins on its own.
- Every plugin needs at least one test, so CI catches a dependency update that breaks at runtime. Render components in jsdom with `setupFieldPlugin` from `@storyblok/field-plugin/test`, which needs `@storyblok/field-plugin` 1.x and TypeScript `"moduleResolution": "bundler"`.
- Decided drift:
  - Vitest: the plugins use Vitest 5, ahead of the workspace's Vitest 4.
  - ESLint: the React plugins use ESLint 9, because `eslint-plugin-react` doesn't support ESLint 10 yet. The Vue plugins use ESLint 10.

## Tooling

- Node 26. The root, every project under `apps/` and the CLI templates keep their own `.nvmrc` with the same exact version, so copies get it too.
- pnpm 12. `deploy` and `docs` are built-in pnpm commands, so run those scripts with `pnpm run`.
- Put dependency overrides in `pnpm-workspace.yaml`, with a comment that names the ticket. pnpm ignores them in a workspace package's `package.json`.
- Pin GitHub Actions by full commit SHA, with a `# vX.Y.Z` comment.

## Nuxt layers

- `apps/space-tool-plugins/space-plugins/nuxt-base` and `nuxt-base-ui` are public API. The starters, and customer projects built from them, extend these layers from `main` through `github:`, so every customer build pulls the latest `main`. A breaking change there (for example a major dependency upgrade, a new package manager or a removed export) can break customer builds right away.
