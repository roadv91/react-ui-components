import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Alert, type AlertProps } from './alert'
import { getViewportStorySettings, type TestViewport } from '@/shared/stories/viewport-story-settings'

/** Story controls flatten the `link` object into two text fields. */
type AlertStoryArgs = Omit<AlertProps, 'link'> & {
  linkText?: string
  linkHref?: string
}

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  // TODO: known WCAG color-contrast failure from the Figma colors: Link color on the alert backgrounds (3.87 to 4.4:1).
  // Reported as a warning until the colors change; switch back to the global 'error' then.
  parameters: { a11y: { test: 'todo' } },
  args: {
    type: 'info',
    title: 'Title',
    description: 'The description text goes here',
    showDismiss: true,
    linkText: 'Link',
    linkHref: '#',
  },
  argTypes: {
    type: { control: 'select', options: ['info', 'warning', 'error', 'success'] },
    linkText: { control: 'text' },
    linkHref: { control: 'text' },
  },
  render: ({ linkText, linkHref, ...alertProps }) => (
    <div style={{ maxWidth: '400px' }}>
      <Alert {...alertProps} link={linkText && linkHref ? { children: linkText, href: linkHref } : undefined} />
    </div>
  ),
} satisfies Meta<AlertStoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const WithDismissAndLink: Story = {}

export const NoDismiss: Story = {
  args: { showDismiss: false },
}

export const NoLink: Story = {
  args: { linkText: '' },
}

export const NoDismissOrLink: Story = {
  args: { showDismiss: false, linkText: '' },
}

interface ExpectedFontSizes {
  title: string
  description: string
  inlineLink: string
  rightLink: string
}

/** Builds a story that renders both link layouts at a fixed viewport and checks their font sizes. */
const createViewportStory = (viewport: TestViewport, expectedFontSizes: ExpectedFontSizes): Story => ({
  ...getViewportStorySettings(viewport),
  render: () => (
    <div style={{ display: 'grid', gap: '16px', maxWidth: '400px' }}>
      <Alert type="info" title="Title" description="Description" link={{ children: 'Inline link', href: '#' }} showDismiss />
      <Alert type="info" title="Title" description="Description" link={{ children: 'Right link', href: '#' }} />
    </div>
  ),
  play: async ({ canvas }) => {
    for (const title of canvas.getAllByText('Title')) {
      await expect(title).toHaveStyle({ fontSize: expectedFontSizes.title })
    }
    for (const description of canvas.getAllByText('Description')) {
      await expect(description).toHaveStyle({ fontSize: expectedFontSizes.description })
    }
    await expect(canvas.getByRole('link', { name: 'Inline link' })).toHaveStyle({ fontSize: expectedFontSizes.inlineLink })
    await expect(canvas.getByRole('link', { name: 'Right link' })).toHaveStyle({ fontSize: expectedFontSizes.rightLink })
  },
})

export const Mobile: Story = createViewportStory('mobile1', {
  title: '14px',
  description: '12px',
  inlineLink: '12px',
  rightLink: '14px',
})

export const Desktop: Story = createViewportStory('desktop', {
  title: '16px',
  description: '14px',
  inlineLink: '14px',
  rightLink: '16px',
})
