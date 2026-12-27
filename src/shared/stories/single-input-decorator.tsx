import type { Decorator } from '@storybook/react-vite'

/**
 * Story-only helper: a decorator that shows one input at a fixed 240px width. Inputs fill their
 * container, so without it they stretch across the whole canvas. Not exported from the library.
 *
 * @param minHeight - Room to reserve in pixels, e.g. for an open dropdown below the input.
 */
export const createSingleInputDecorator = (minHeight?: number): Decorator =>
  function SingleInputDecorator(Story) {
    return <div style={{ width: '240px', minHeight }}><Story /></div>
  }
