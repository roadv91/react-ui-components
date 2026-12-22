import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { MultiSelectInput } from './multi-select-input'
import type { SelectOption } from '@/shared/utils/input-types'

const peopleOptions: SelectOption[] = ['Joshua', 'Nathaniel', 'Michael', 'Gemmalee', 'Connie', 'Nandini', 'Caroline'].map(name => ({
  id: name.toLowerCase(),
  label: name,
  value: name.toLowerCase(),
}))

// Fixed width + room below for the open dropdown
const singleInputDecorator: Decorator = Story => <div style={{ width: '240px', minHeight: '300px' }}><Story /></div>

const meta = {
  title: 'Inputs/Multi Select Input',
  component: MultiSelectInput,
  decorators: [singleInputDecorator],
  args: {
    id: 'multi-select-playground',
    label: 'People',
    placeholder: 'Select people',
    description: '',
    errorMessage: '',
    required: false,
    disabled: false,
    size: 'sm',
    options: peopleOptions,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    options: { control: false },
    onChange: { action: 'changed' },
  },
} satisfies Meta<typeof MultiSelectInput>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Controlled usage, printing the selected values. */
export const Controlled: Story = {
  parameters: { controls: { disable: true } },
  render: function ControlledStory() {
    const [selectedPeople, setSelectedPeople] = useState<string[]>(['joshua'])
    return (
      <>
        <MultiSelectInput id="multi-select-controlled" label="People" placeholder="Select people" size="sm" options={peopleOptions} value={selectedPeople} onChange={setSelectedPeople} />
        <p style={{ fontFamily: 'Open Sans, sans-serif', fontSize: '12px' }}>Selected: {selectedPeople.join(', ') || 'none'}</p>
      </>
    )
  },
}

export const WithError: Story = {
  args: { id: 'multi-select-error', errorMessage: 'Please select at least one person.' },
}
