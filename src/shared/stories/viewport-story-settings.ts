/** Storybook's names for the viewports (from `MINIMAL_VIEWPORTS`) that the responsive tests run at. */
export type TestViewport = 'mobile1' | 'desktop'

/**
 * Story-only helper: settings for a story that tests a component's styles at one fixed viewport.
 * Spread into the story. The story is left out of the Docs page, which ignores a story's viewport,
 * and has no controls, since its play function checks fixed examples.
 * Not exported from the library.
 *
 * @param viewport - {@link TestViewport}
 */
export const getViewportStorySettings = (viewport: TestViewport) => ({
  tags: ['!autodocs'],
  globals: { viewport: { value: viewport } },
  parameters: { controls: { disable: true } },
})
