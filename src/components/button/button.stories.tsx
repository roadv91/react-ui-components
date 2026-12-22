import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button } from './button'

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

export const Playground: Story = {}

export const PrimaryMd: Story = { args: { variant: 'primary', size: 'md' } }
export const PrimaryMdDisabled: Story = { args: { variant: 'primary', size: 'md', disabled: true } }
export const PrimarySm: Story = { args: { variant: 'primary', size: 'sm' } }
export const PrimarySmDisabled: Story = { args: { variant: 'primary', size: 'sm', disabled: true } }
export const SecondaryMd: Story = { args: { variant: 'secondary', size: 'md' } }
export const SecondaryMdDisabled: Story = { args: { variant: 'secondary', size: 'md', disabled: true } }
export const SecondarySm: Story = { args: { variant: 'secondary', size: 'sm' } }
export const SecondarySmDisabled: Story = { args: { variant: 'secondary', size: 'sm', disabled: true } }
