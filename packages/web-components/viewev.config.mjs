import { defineConfig } from 'viewev';

export default defineConfig({
  provider: { type: 'storybook', staticDir: 'storybook-static' },
  viewport: { width: 1280, height: 720 },
  // Every story is captured once per Carbon theme (ids like components-wcbutton--primary@g100).
  // The preview's decorator turns the `theme` global into the data-carbon-theme attribute, and
  // Viewev waits for that attribute before each screenshot, so a theme that was not applied fails
  // instead of passing in the wrong theme.
  themes: {
    values: ['white', 'g10', 'g90', 'g100'],
    apply: { storybookGlobal: 'theme' },
    verify: { selector: 'html[data-carbon-theme="{theme}"]' },
  },
  // On pull requests Viewev builds the target branch (GITHUB_BASE_REF) with these commands
  // and compares its screenshots with the pull request's.
  reference: {
    baseRef: 'origin/main',
    build: [
      { command: 'npm', args: ['ci'] },
      { command: 'npm', args: ['run', 'build-storybook'] },
    ],
  },
});
