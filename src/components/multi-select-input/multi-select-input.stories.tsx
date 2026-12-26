import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import { MultiSelectInput } from './multi-select-input'
import type { SelectOption } from '@/shared/utils/input-types'
import { createSingleInputDecorator } from '@/shared/stories/single-input-decorator'

const peopleOptions: SelectOption[] = ['Joshua', 'Nathaniel', 'Michael', 'Gemmalee', 'Connie', 'Nandini', 'Caroline'].map(name => ({
  id: name.toLowerCase(),
  label: name,
  value: name.toLowerCase(),
}))

const meta = {
  title: 'Inputs/Multi Select Input',
  component: MultiSelectInput,
  // TODO: known WCAG color-contrast failure from the Figma colors: input placeholder color (2.54:1).
  // Reported as a warning until the colors change; switch back to the global 'error' then.
  parameters: { a11y: { test: 'todo' } },
  decorators: [createSingleInputDecorator(300)], // Leaves room below the input for the open dropdown
  args: {
    id: 'multi-select-input-default',
    label: 'People',
    placeholder: 'Select people',
    description: '',
    errorMessage: '',
    required: false,
    disabled: false,
    size: 'sm',
    options: peopleOptions,
    onChange: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    options: { control: false },
  },
} satisfies Meta<typeof MultiSelectInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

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

// Interaction tests: left out of the Docs page because they change the input as soon as they render

export const TogglesWithMouse: Story = {
  tags: ['!autodocs'],
  args: { id: 'multi-select-mouse' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'People' })

    await userEvent.click(trigger)
    await expect(canvas.getByRole('listbox', { name: 'People' })).toHaveAttribute('aria-multiselectable', 'true')
    await userEvent.click(canvas.getByRole('option', { name: 'Michael' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Joshua' }))

    // Keeps the order they were chosen in, and the list stays open
    await expect(args.onChange).toHaveBeenLastCalledWith(['michael', 'joshua'])
    await expect(canvas.getAllByRole('option', { selected: true })).toHaveLength(2)
    await expect(trigger).toHaveTextContent('Select people, 2 selected')

    await userEvent.click(canvas.getByRole('option', { name: 'Michael' }))
    await expect(args.onChange).toHaveBeenLastCalledWith(['joshua'])
    await expect(canvas.getByRole('option', { name: 'Michael' })).toHaveAttribute('aria-selected', 'false')
  },
}

export const TogglesWithKeyboard: Story = {
  tags: ['!autodocs'],
  args: { id: 'multi-select-keyboard' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'People' })

    await userEvent.tab()
    await userEvent.keyboard('{Enter}') // Opens the list with the first option highlighted
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}')

    await expect(args.onChange).toHaveBeenLastCalledWith(['joshua', 'nathaniel'])
    await expect(canvas.getByRole('listbox')).toBeVisible()

    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
    await expect(trigger).toHaveFocus()
  },
}
