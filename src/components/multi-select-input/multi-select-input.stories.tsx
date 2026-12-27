import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import { MultiSelectInput } from './multi-select-input'
import type { SelectOption } from '@/shared/utils/input-types'
import { getHighlightedOption } from '@/shared/stories/get-highlighted-option'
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

export const OpensWithKeyboard: Story = {
  tags: ['!autodocs'],
  args: { id: 'multi-select-keyboard-open' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'People' })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()

    for (const key of ['{Enter}', '[Space]', '{ArrowDown}', '{ArrowUp}']) {
      await userEvent.keyboard(key)
      await expect(canvas.getByRole('listbox')).toBeVisible()
      await expect(getHighlightedOption(trigger)).toHaveTextContent('Joshua')
      await userEvent.keyboard('{Escape}')
    }

    // These keys only work while the list is open
    await userEvent.keyboard('{Home}{End}{Escape}')
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const MovesHighlightWithKeyboard: Story = {
  tags: ['!autodocs'],
  args: { id: 'multi-select-keyboard-move' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'People' })
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')

    const steps = [
      { key: '{ArrowDown}', highlightedOption: 'Nathaniel' },
      { key: '{ArrowDown}', highlightedOption: 'Michael' },
      { key: '{ArrowUp}', highlightedOption: 'Nathaniel' },
      { key: '{End}', highlightedOption: 'Caroline' },
      { key: '{ArrowDown}', highlightedOption: 'Caroline' }, // Stops at the last option
      { key: '{Home}', highlightedOption: 'Joshua' },
      { key: '{ArrowUp}', highlightedOption: 'Joshua' }, // Stops at the first option
    ]
    for (const { key, highlightedOption } of steps) {
      await userEvent.keyboard(key)
      await expect(getHighlightedOption(trigger)).toHaveTextContent(highlightedOption)
    }

    // Moving the highlight doesn't select anything
    await expect(trigger).toHaveFocus()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const TogglesWithKeyboard: Story = {
  tags: ['!autodocs'],
  args: { id: 'multi-select-keyboard-toggle' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'People' })
    await userEvent.tab()
    await userEvent.keyboard('{Enter}') // Opens the list with the first option highlighted

    await userEvent.keyboard('{Enter}')
    await expect(args.onChange).toHaveBeenLastCalledWith(['joshua'])
    await userEvent.keyboard('{ArrowDown}[Space]')
    await expect(args.onChange).toHaveBeenLastCalledWith(['joshua', 'nathaniel'])

    // The same keys unselect, and the list stays open throughout
    await userEvent.keyboard('[Space]')
    await expect(args.onChange).toHaveBeenLastCalledWith(['joshua'])
    await userEvent.keyboard('{ArrowUp}{Enter}')
    await expect(args.onChange).toHaveBeenLastCalledWith([])

    await expect(args.onChange).toHaveBeenCalledTimes(4)
    await expect(canvas.getByRole('listbox')).toBeVisible()
    await expect(trigger).toHaveFocus()
  },
}

export const KeepsSelectionWhenClosed: Story = {
  tags: ['!autodocs'],
  args: { id: 'multi-select-keep', initialValue: ['michael'] },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'People' })

    // Opens on the first selected option
    await userEvent.click(trigger)
    await expect(getHighlightedOption(trigger)).toHaveTextContent('Michael')
    await userEvent.click(canvasElement) // Outside the input

    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
    await expect(trigger).toHaveTextContent('Select people, 1 selected')
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const ClosesWithoutSelecting: Story = {
  tags: ['!autodocs'],
  args: { id: 'multi-select-close' },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'People' })

    /** Opens the list and highlights an option, so closing could select it by mistake. */
    const openAndHighlightOption = async () => {
      await userEvent.click(trigger)
      await userEvent.keyboard('{ArrowDown}')
      await expect(getHighlightedOption(trigger)).toHaveTextContent('Nathaniel')
      await expect(canvas.queryByRole('option', { selected: true })).not.toBeInTheDocument()
    }
    const expectClosedWithoutValue = async () => {
      await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
      await expect(canvas.getByText('Select people')).toBeVisible()
      await expect(trigger).toHaveTextContent(/^Select people$/) // No "1 selected" after it
      await expect(args.onChange).not.toHaveBeenCalled()
    }

    await openAndHighlightOption()
    await userEvent.keyboard('{Escape}')
    await expectClosedWithoutValue()
    await expect(trigger).toHaveFocus()

    await openAndHighlightOption()
    await userEvent.tab()
    await expectClosedWithoutValue()
    await expect(trigger).not.toHaveFocus()

    await openAndHighlightOption()
    await userEvent.click(canvasElement) // Outside the input
    await expectClosedWithoutValue()

    // Reopening confirms nothing was selected
    await userEvent.click(trigger)
    await expect(canvas.queryByRole('option', { selected: true })).not.toBeInTheDocument()
  },
}
