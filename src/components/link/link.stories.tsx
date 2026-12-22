import type { Meta, StoryObj } from '@storybook/react-vite'
import { Link } from './link'

const meta = {
  title: 'Actions/Link',
  component: Link,
  args: {
    children: 'Learn more',
    href: '#',
    size: 'md',
    showLeftIcon: false,
    showRightIcon: false,
  },
  argTypes: {
    children: { control: 'text', name: 'label' },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'xxl'] },
  },
} satisfies Meta<typeof Link>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

const withBothIcons = { showLeftIcon: true, showRightIcon: true }

export const Small: Story = { args: { ...withBothIcons, size: 'sm' } }
export const Medium: Story = { args: { ...withBothIcons, size: 'md' } }
export const Large: Story = { args: { ...withBothIcons, size: 'lg' } }
export const ExtraLarge: Story = { args: { ...withBothIcons, size: 'xl' } }
export const ExtraExtraLarge: Story = { args: { ...withBothIcons, size: 'xxl' } }
