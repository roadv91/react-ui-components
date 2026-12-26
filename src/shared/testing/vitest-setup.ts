/**
 * Setup for the `unit` Vitest project (see `vitest.config.ts`). Runs before every unit test file.
 */
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Vitest globals are off, so Testing Library can't register its automatic cleanup — unmount here instead
afterEach(() => {
  cleanup()
})
