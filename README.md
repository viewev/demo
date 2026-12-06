# viewev-demo

A tiny component library (one `Button`, two stories) used to demo
[Viewev](https://github.com/viewev/viewev) visual regression testing in GitHub Actions.

## Local development

```bash
npm install
npm run storybook          # Storybook on http://localhost:6006
npm run build-storybook    # static build in storybook-static/
```

## Visual tests

Viewev `0.1.0-beta.5` is installed as a dev dependency and configured in `viewev.config.mjs`.

```bash
npx playwright@1.60.0 install chromium   # once, for local runs
npm run build-storybook
npm run viewev:doctor
npm run viewev:test                      # compares with origin/main, report in .viewev/report
```

Local screenshots can differ slightly from CI (fonts, OS). CI runs inside the
`mcr.microsoft.com/playwright:v1.60.0-noble` container and captures both the PR and its target
branch in the same environment, so only that comparison matters.

## CI

- `.github/workflows/visual-tests.yml` runs on every pull request with read-only permissions and
  uploads `.viewev/report` as the `viewev-report` artifact.
- `.github/workflows/viewev-pages.yml` runs from the default branch after the visual test workflow
  completes, publishes the report to `gh-pages` under `pr/<number>/`, comments on the PR with the
  link, and deletes `pr/<number>/` when the PR is merged or closed.

### One-time setup

1. Merge both workflows to `main` (the Pages workflow only works once it exists on the default
   branch, so the PR that adds it does not publish a report).
2. Open any later PR so the publisher creates the `gh-pages` branch.
3. **Settings → Pages → Build and deployment**: deploy from branch `gh-pages`, folder `/ (root)`.
4. **Settings → Actions → General → Workflow permissions**: allow workflows to push (read and
   write), so `GITHUB_TOKEN` can update `gh-pages` and comment on PRs.
5. Optional repository variables: `VIEWEV_REPORT_REF` (pin the trusted Viewev renderer to a tag or
   commit) and `VIEWEV_PAGES_URL`.
