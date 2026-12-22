import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { LinkButton } from './link-button'

const meta = {
  title: 'Actions/Link Button',
  component: LinkButton,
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
  },
} satisfies Meta<typeof LinkButton>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

const withBothIcons = { showLeftIcon: true, showRightIcon: true }

export const Small: Story = { args: { ...withBothIcons, size: 'sm' } }
export const Medium: Story = { args: { ...withBothIcons, size: 'md' } }
export const Large: Story = { args: { ...withBothIcons, size: 'lg' } }
export const ExtraLarge: Story = { args: { ...withBothIcons, size: 'xl' } }
export const ExtraExtraLarge: Story = { args: { ...withBothIcons, size: 'xxl' } }
