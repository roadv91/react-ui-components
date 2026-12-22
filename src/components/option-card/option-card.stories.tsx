import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { OptionCard } from './option-card'
import { iconComponentsMap } from '@/components/icon/features/icon-components-map'

const meta = {
  title: 'Inputs/Option Card',
  component: OptionCard,
  decorators: [Story => <div style={{ maxWidth: '480px', padding: '16px', backgroundColor: 'var(--semantic-page-bg)' }}><Story /></div>],
  args: {
    name: 'playground',
    value: 'card',
    title: 'Card Title',
    description: 'Card Description - placeholder text',
    icon: 'Invoice',
    disabled: false,
  },
  argTypes: {
    icon: { control: 'select', options: Object.keys(iconComponentsMap) },
    onChange: { action: 'changed' },
  },
} satisfies Meta<typeof OptionCard>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Selected: Story = {
  args: { name: 'selected', defaultChecked: true },
}

/** How the cards are used on the Home Page: one question, two choices, controlled selection. */
export const SplitMethodGroup: Story = {
  parameters: { controls: { disable: true } },
  render: function SplitMethodGroupStory() {
    const [splitMethod, setSplitMethod] = useState('')
    return (
      <fieldset style={{ display: 'flex', flexDirection: 'column', gap: '20px', border: 'none', margin: 0, padding: 0 }}>
        <legend style={{ marginBottom: '20px', fontFamily: 'Open Sans, sans-serif', fontSize: '20px' }}>
          How do you want to split the bill?
        </legend>
        <OptionCard
          name="split-method"
          value="even"
          icon="UsersThree"
          title="Even Split"
          description="Divide equally among everyone"
          checked={splitMethod === 'even'}
          onChange={event => setSplitMethod(event.target.value)}
        />
        <OptionCard
          name="split-method"
          value="by-item"
          icon="Invoice"
          title="Split by Item"
          description="Assign item(s) to people"
          checked={splitMethod === 'by-item'}
          onChange={event => setSplitMethod(event.target.value)}
        />
      </fieldset>
    )
  },
}
