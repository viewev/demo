import { defineConfig } from 'viewev';

export default defineConfig({
  provider: { type: 'storybook', staticDir: 'storybook-static' },
  viewport: { width: 1280, height: 720 },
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
