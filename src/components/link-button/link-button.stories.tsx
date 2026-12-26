import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { LinkButton } from './link-button'

const meta = {
  title: 'Actions/Link Button',
  component: LinkButton,
  parameters: {
    docs: {
      description: {
        // Replaces the JSDoc description on the Docs page: Storybook can't render JSDoc {@link} tags
        component: 'Looks like a link but triggers an action instead of navigating. Renders a `<button>`; use [Link](?path=/docs/actions-link--docs) for navigation.',
      },
    },
  },
  args: {
    children: 'Learn more',
    size: 'md',
    showLeftIcon: false,
    showRightIcon: false,
    onClick: fn(),
  },
  argTypes: {
    children: { control: 'text', name: 'label' },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'xxl'] },
    // Functions can't be edited as JSON; clicks are logged in the Actions panel via fn()
    onClick: { control: false },
  },
} satisfies Meta<typeof LinkButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

const withBothIcons = { showLeftIcon: true, showRightIcon: true }

export const Small: Story = { args: { ...withBothIcons, size: 'sm' } }
export const Medium: Story = { args: { ...withBothIcons, size: 'md' } }
export const Large: Story = { args: { ...withBothIcons, size: 'lg' } }
export const ExtraLarge: Story = { args: { ...withBothIcons, size: 'xl' } }
export const ExtraExtraLarge: Story = { args: { ...withBothIcons, size: 'xxl' } }
