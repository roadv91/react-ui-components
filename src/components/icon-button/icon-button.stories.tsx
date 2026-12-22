import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton } from './icon-button'
import { iconComponentsMap } from '@/components/icon/features/icon-components-map'

const meta = {
  title: 'Actions/Icon Button',
  component: IconButton,
  args: {
    icon: 'Invoice',
    label: 'View invoice',
    size: 'lg',
    variant: 'default',
    disabled: false,
  },
  argTypes: {
    icon: { control: 'select', options: Object.keys(iconComponentsMap) },
    size: { control: 'inline-radio', options: ['lg', 'sm'] },
    variant: { control: 'inline-radio', options: ['default', 'destructive'] },
    onClick: { action: 'clicked' },
  },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Destructive: Story = {
  args: { icon: 'Trash', label: 'Delete item', size: 'sm', variant: 'destructive' },
}

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      <IconButton icon="Invoice" label="View invoice" size="lg" />
      <IconButton icon="Invoice" label="View invoice" size="sm" />
      <IconButton icon="Trash" label="Delete item" size="lg" variant="destructive" />
      <IconButton icon="Trash" label="Delete item" size="sm" variant="destructive" />
      <IconButton icon="Trash" label="Delete item" size="sm" variant="destructive" disabled />
    </div>
  ),
}
