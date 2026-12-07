# viewev-demo

An [Nx](https://nx.dev) monorepo used to demo [Viewev](https://github.com/viewev/viewev) visual
regression testing in GitHub Actions. Each package has its own Storybook and its own Viewev config.

| Package | Path | Contents | Storybook |
| --- | --- | --- | --- |
| `@viewev-demo/react` | `packages/react` | React `Button`, 2 stories | http://localhost:6006 |
| `@viewev-demo/web-components` | `packages/web-components` | Lit `wc-button`, 2 stories | http://localhost:6007 |

## Local development

```bash
npm install
npm run storybook:react             # React Storybook on :6006
npm run storybook:web-components    # web components Storybook on :6007
npm run build-storybook             # builds both (cached by Nx)
npm run typecheck
```

Run a single package with Nx, e.g. `npx nx run @viewev-demo/react:build-storybook`.

## Visual tests

Viewev is a root dev dependency and configured per package in
`packages/<name>/viewev.config.mjs`. `viewev-test` depends on `build-storybook`, so Nx builds first.

```bash
npx playwright@1.60.0 install chromium   # once, for local runs
npm run viewev:doctor                    # both packages
npm run viewev:test                      # both packages, reports in packages/<name>/.viewev/report
npx nx run @viewev-demo/web-components:viewev-test   # one package
```

Local screenshots can differ slightly from CI (fonts, OS). CI runs inside the
`mcr.microsoft.com/playwright:v1.60.0-noble` container and captures both the PR and its target
branch in the same environment, so only that comparison matters.

## CI

- `.github/workflows/visual-tests.yml` runs on every pull request with read-only permissions, runs
  the visual tests of both packages and uploads `viewev-report-react` and
  `viewev-report-web-components` artifacts.
- `.github/workflows/viewev-pages.yml` runs from the default branch after the visual test workflow
  completes, publishes each report to `gh-pages` under `pr/<number>/<package>/`, comments on the PR
  with the links, sets a `viewev/report/<package>` status per package, and deletes `pr/<number>/`
  when the PR is merged or closed.

### One-time setup

1. Merge both workflows to `main` (the Pages workflow only works once it exists on the default
   branch, so the PR that adds it does not publish a report).
2. Open any later PR so the publisher creates the `gh-pages` branch.
3. **Settings → Pages → Build and deployment**: deploy from branch `gh-pages`, folder `/ (root)`.
4. **Settings → Actions → General → Workflow permissions**: allow workflows to push (read and
   write), so `GITHUB_TOKEN` can update `gh-pages` and comment on PRs.
5. Optional repository variables: `VIEWEV_REPORT_REF` (pin the trusted Viewev renderer to a tag or
   commit) and `VIEWEV_PAGES_URL`.
