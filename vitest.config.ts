import { defineConfig, mergeConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { fileURLToPath } from 'node:url'
import viteConfig from './vite.config.ts'

const storybookConfigDirectory = fileURLToPath(new URL('./.storybook', import.meta.url))

/**
 * Two test projects share the Vite config (React plugin, `@/` alias, SCSS modules):
 * - `unit`: plain Vitest in jsdom for logic — utils, hooks, form state. Files: `*.test.ts(x)`.
 * - `storybook`: every story runs in real Chromium (Playwright) as a smoke test, plus its
 *   play function and an axe accessibility check (`a11y.test: 'error'` in `.storybook/preview.ts`).
 */
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      projects: [
        {
          extends: true,
          test: {
            name: 'unit',
            environment: 'jsdom',
            include: ['src/**/*.test.{ts,tsx}'],
            setupFiles: ['./src/shared/testing/vitest-setup.ts'],
          },
        },
        {
          extends: true,
          plugins: [
            storybookTest({
              configDir: storybookConfigDirectory,
              // Started on demand when tests are run from the Storybook UI or in watch mode
              storybookScript: 'npm run storybook -- --no-open',
            }),
          ],
          test: {
            name: 'storybook',
            browser: {
              enabled: true,
              provider: playwright({}),
              headless: true,
              instances: [{ browser: 'chromium' }],
            },
          },
        },
      ],
      coverage: {
        provider: 'v8',
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/**/*.stories.tsx', 'src/**/*.test.{ts,tsx}', 'src/shared/testing/**', 'src/App.tsx', 'src/main.tsx'],
      },
    },
  }),
)
