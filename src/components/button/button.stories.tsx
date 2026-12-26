import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { Button } from './button'
import { getViewportStorySettings, type TestViewport } from '@/shared/stories/viewport-story-settings'

const meta = {
  title: 'Actions/Button',
  component: Button,
  args: {
    children: 'Click me',
    variant: 'primary',
    size: 'md',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    children: {
      control: 'text',
      name: 'label',
      description: 'Maps to the `children` prop of Button — the text displayed inside the button.',
    },
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const PrimaryMd: Story = { args: { variant: 'primary', size: 'md' } }
export const PrimaryMdDisabled: Story = { args: { variant: 'primary', size: 'md', disabled: true } }
export const PrimarySm: Story = { args: { variant: 'primary', size: 'sm' } }
export const PrimarySmDisabled: Story = { args: { variant: 'primary', size: 'sm', disabled: true } }
export const SecondaryMd: Story = { args: { variant: 'secondary', size: 'md' } }
export const SecondaryMdDisabled: Story = { args: { variant: 'secondary', size: 'md', disabled: true } }
export const SecondarySm: Story = { args: { variant: 'secondary', size: 'sm' } }
export const SecondarySmDisabled: Story = { args: { variant: 'secondary', size: 'sm', disabled: true } }

interface ExpectedButtonStyles {
  fontSize: string
  padding: string
}

/** Builds a story that renders both button sizes at a fixed viewport and checks their text size and padding. */
const createViewportStory = (viewport: TestViewport, expectedStyles: Record<'md' | 'sm', ExpectedButtonStyles>): Story => ({
  ...getViewportStorySettings(viewport),
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
      <Button size="md">Medium</Button>
      <Button size="sm">Small</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Medium' })).toHaveStyle({ ...expectedStyles.md })
    await expect(canvas.getByRole('button', { name: 'Small' })).toHaveStyle({ ...expectedStyles.sm })
  },
})

export const Mobile: Story = createViewportStory('mobile1', {
  md: { fontSize: '24px', padding: '8px 16px' },
  sm: { fontSize: '18px', padding: '8px 12px' },
})

export const Desktop: Story = createViewportStory('desktop', {
  md: { fontSize: '28px', padding: '12px 32px' },
  sm: { fontSize: '20px', padding: '8px 20px' },
})
