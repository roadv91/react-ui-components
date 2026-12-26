import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Pill } from './pill'

const meta = {
  title: 'Data Display/Pill',
  component: Pill,
  args: {
    label: 'Pill text',
  },
  argTypes: {
    onDismiss: { action: 'dismissed' },
  },
} satisfies Meta<typeof Pill>

export default meta
type Story = StoryObj<typeof meta>

export const Dismissible: Story = {}

// Rendered without `onDismiss` so no dismiss button appears
export const Static: Story = {
  render: ({ label }) => <Pill label={label} />,
}

/** Pills removed by the parent when their dismiss button is pressed. */
export const RemovableList: Story = {
  parameters: { controls: { disable: true } },
  render: function RemovableListStory() {
    const [names, setNames] = useState(['Alex', 'Sam', 'Jordan', 'A very long name that truncates'])
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '320px' }}>
        {names.map(name => (
          <Pill key={name} label={name} onDismiss={() => setNames(current => current.filter(existingName => existingName !== name))} />
        ))}
      </div>
    )
  },
}
