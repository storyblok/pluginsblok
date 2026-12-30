# Release Process

Packages are released in two steps:

1. **Release** sets the new versions, pushes a version commit and tags, and creates the GitHub releases.
2. **Publish** builds the packages and publishes them to npm.

Both steps normally run as GitHub Actions workflows. Merging a PR never releases or publishes anything.

The publishable packages are the projects tagged `npm:public`: `@storyblok/field-plugin`, `@storyblok/field-plugin-cli` and `@storyblok/app-extension-auth`. Each one is versioned on its own.

## How versions are decided

PRs are squash-merged, and the squashed commit takes the **PR title** as its title and the **PR body** as its body. The commits inside a PR don't count. The `Semantic PR Check` workflow checks that the title follows conventional commits.

| PR title                                                           | Version bump |
| ------------------------------------------------------------------ | ------------ |
| `fix: ...`                                                         | patch        |
| `feat: ...`                                                        | minor        |
| `feat!: ...`                                                       | major        |
| any other type (`perf`, `refactor`, `build`, `chore`, `docs`, ...) | none         |

- A line starting with `BREAKING CHANGE:` in the PR body also makes a major, whatever the title type.
- Nx decides which packages a commit affects from the files it changes, not from the scope. A scope like `(SHAPE-123)` is only the ticket key, and a `fix` that only touches `apps/` releases nothing.
- When reviewing, check the title type and the body as carefully as the code: renaming a PR just before merging changes the release.

## Releasing with CI

### 1. Release

Run **Actions → Release → Run workflow** on the branch to release from.

| Input           | Use                                                                                                            |
| --------------- | -------------------------------------------------------------------------------------------------------------- |
| `preid`         | Empty for a stable release. `beta`, `alpha`, `next` or `rc` for a prerelease.                                  |
| `projects`      | Empty for all packages, or a comma-separated list, e.g. `@storyblok/field-plugin,@storyblok/field-plugin-cli`. |
| `first_release` | Only for a package's first release on a branch (no previous tag).                                              |

The workflow runs three jobs:

1. **Validate channel**: stable releases only run on `main`, and prereleases only off `main`.
2. **Dry Run**: runs the tests and `nx release --dry-run`. Check the versions in its log before approving.
3. **Release (Production)**: waits for a maintainer's approval, then bumps the versions, pushes the version commit and tags, and creates the GitHub releases.

The workflow has no input for an explicit version. To set one, see [Releasing by hand](#releasing-by-hand).

### 2. Before publishing

No workflow checks the packed packages, and a broken version on npm can't be cleanly unpublished. On the released branch, pull the version commit and check that no `catalog:` or `workspace:` version is left in the tarballs:

```bash
pnpm install
pnpm nx run-many -t build -p tag:npm:public
out=$(mktemp -d)
pnpm --filter @storyblok/field-plugin --filter @storyblok/field-plugin-cli --filter @storyblok/app-extension-auth pack --pack-destination "$out"
for f in "$out"/*.tgz; do mkdir -p "${f%.tgz}" && tar -xzf "$f" -C "${f%.tgz}"; done
grep -rnE --include=package.json '"(catalog|workspace):' "$out" || echo "No unresolved versions"
```

Any match means that package isn't ready to publish.

### 3. Publish

Run **Actions → Publish → Run workflow** on the same branch. It builds the packages from the new versions and publishes them with npm trusted publishing (OIDC), which adds provenance. It also waits for a maintainer's approval.

The npm tag comes from the branch: `main` publishes to `latest`, and `beta`, `alpha` or `next` publish to the tag of the same name.

### 4. After publishing

1. Check the versions on npm, e.g. `npm view @storyblok/field-plugin-cli version`.
2. For a CLI release, create a plugin with each package manager and structure, and check that it installs and builds:

   | Package manager | Structure  |
   | --------------- | ---------- |
   | npm             | standalone |
   | npm             | monorepo   |
   | pnpm            | standalone |
   | pnpm            | monorepo   |

   ```bash
   npx @storyblok/field-plugin-cli@latest create --dir=smoke --pluginName=smoke --template=react --structure=standalone --packageManager=pnpm
   ```

   For a prerelease, replace `@latest` with the branch's tag, e.g. `@beta`. A monorepo also needs `--repoName`.

3. Edit the GitHub release if it needs a note for users, for example on a breaking change.

If Publish fails after Release, the tags and GitHub releases already exist. Fix the cause and run Publish again; don't delete the tags.

## Releasing by hand

Use this only when the workflows can't be used, for example to set an explicit version. Run it from an up-to-date checkout of the branch to release, with push access to it (`main` is protected).

**Version with a GitHub release:**

```bash
pnpm nx release --skip-publish                                       # versions from conventional commits
pnpm nx release 1.2.3 --skip-publish --projects=@storyblok/field-plugin   # an explicit version
```

This commits, tags, pushes and creates the GitHub releases. It needs a GitHub token in `GITHUB_TOKEN` or a logged-in `gh`.

**Version without a GitHub release** (for example a silent prerelease):

```bash
pnpm nx release version 1.2.3 --projects=@storyblok/field-plugin --git-commit --git-tag
git push --follow-tags
```

On its own, `nx release version` only changes the files, so `--git-commit` and `--git-tag` are needed.

**Publish:** run the Publish workflow as usual, after the [checks before publishing](#2-before-publishing). Publishing from a laptop is a last resort: it needs npm publish rights and an OTP, and the packages get no provenance:

```bash
pnpm nx run-many -t build -p tag:npm:public
pnpm nx release publish --tag=latest
```

## Field plugin SDK and CLI

Only `@storyblok/field-plugin` (SDK) and `@storyblok/field-plugin-cli` publish. The `@storyblok/*` helpers in the field-plugin folder are private and ship inside the SDK as subpath exports (e.g. `@storyblok/field-plugin/vite`).

The CLI build copies the templates and pins the SDK version from disk, exactly (`"@storyblok/field-plugin": "1.7.3"`). Because Publish runs after Release, the templates get the new SDK version.

- **Publishing both:** the CLI's publish waits for the SDK's, and is skipped if the SDK fails. When publishing the CLI alone (`projects=@storyblok/field-plugin-cli`), make sure its SDK version is already on npm.
- **An SDK-only release doesn't refresh the templates.** The CLI only releases with its own commits, so after a notable SDK release, release the CLI too.

## Distribution tags

Users install prereleases through their npm tag:

```bash
npm install @storyblok/field-plugin         # latest stable
npm install @storyblok/field-plugin@next
npm install @storyblok/field-plugin@beta
npm install @storyblok/field-plugin@alpha
```
