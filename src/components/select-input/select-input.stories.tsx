import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { SelectInput, type SelectInputProps } from './select-input'
import { InputStatesGrid, type InputStateExample } from '@/shared/stories/input-states-grid'
import { createSingleInputDecorator } from '@/shared/stories/single-input-decorator'
import type { SelectOption } from '@/shared/utils/input-types'

const fruitOptions: SelectOption[] = [
  { id: 'apple', label: 'Apple', value: 'apple' },
  { id: 'banana', label: 'Banana', value: 'banana' },
  { id: 'cherry', label: 'Cherry', value: 'cherry' },
  { id: 'dragonfruit', label: 'Dragonfruit', value: 'dragonfruit' },
  { id: 'elderberry', label: 'Elderberry', value: 'elderberry' },
  { id: 'fig', label: 'Fig', value: 'fig' },
  { id: 'grape', label: 'Grape', value: 'grape' },
  { id: 'honeydew', label: 'Honeydew', value: 'honeydew' },
]

const meta = {
  title: 'Inputs/Select Input',
  component: SelectInput,
  // TODO: known WCAG color-contrast failure from the Figma colors: input helper text and placeholder color (2.54:1).
  // Reported as a warning until the colors change; switch back to the global 'error' then.
  parameters: { a11y: { test: 'todo' } },
  args: {
    id: 'select-input-default',
    label: 'Favourite fruit',
    placeholder: 'Select a fruit',
    description: 'Helper description',
    errorMessage: '',
    required: false,
    showRequiredIndicator: true,
    disabled: false,
    size: 'md',
    options: fruitOptions,
    onChange: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    options: { control: false },
  },
} satisfies Meta<typeof SelectInput>

export default meta
type Story = StoryObj<typeof meta>

// Leaves room below the input for the open dropdown
const singleInputDecorator = createSingleInputDecorator(280)

export const Default: Story = {
  decorators: [singleInputDecorator],
}

export const WithInitialValue: Story = {
  decorators: [singleInputDecorator],
  args: { id: 'select-initial', initialValue: 'cherry' },
}

const selectInputStates: InputStateExample<SelectInputProps>[] = [
  { key: 'default', heading: 'Default', props: { description: 'Helper description' } },
  { key: 'required', heading: 'Required', props: { description: 'Helper description', required: true } },
  { key: 'error', heading: 'Error', props: { errorMessage: 'Please select a fruit' } },
  { key: 'disabled', heading: 'Disabled', props: { description: 'Helper description', initialValue: 'apple', disabled: true } },
]

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <InputStatesGrid
      states={selectInputStates}
      renderInput={(inputId, size, stateProps) => (
        <SelectInput id={inputId} size={size} label="Fruit" placeholder="Select a fruit" options={fruitOptions} {...stateProps} />
      )}
    />
  ),
}

// Interaction tests: left out of the Docs page because they change the input as soon as they render

/** The option the arrow keys are on. Focus stays on the trigger, which points to the option by id. */
const getHighlightedOption = (trigger: HTMLElement) =>
  document.getElementById(trigger.getAttribute('aria-activedescendant') ?? '')

export const ChoosesWithMouse: Story = {
  tags: ['!autodocs'],
  decorators: [singleInputDecorator],
  args: { id: 'select-mouse' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Favourite fruit' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(canvas.getByRole('option', { name: 'Banana' }))

    await expect(args.onChange).toHaveBeenCalledExactlyOnceWith('banana')
    await expect(trigger).toHaveTextContent('Banana')
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
    await expect(trigger).toHaveFocus()

    // Reopening marks the chosen option
    await userEvent.click(trigger)
    await expect(canvas.getByRole('option', { name: 'Banana', selected: true })).toBeVisible()
  },
}

export const OpensWithKeyboard: Story = {
  tags: ['!autodocs'],
  decorators: [singleInputDecorator],
  args: { id: 'select-keyboard-open' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Favourite fruit' })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()

    for (const key of ['{Enter}', '[Space]', '{ArrowDown}', '{ArrowUp}']) {
      await userEvent.keyboard(key)
      await expect(canvas.getByRole('listbox')).toBeVisible()
      await expect(getHighlightedOption(trigger)).toHaveTextContent('Apple')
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
  decorators: [singleInputDecorator],
  args: { id: 'select-keyboard-move' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Favourite fruit' })
    await userEvent.tab()
    await userEvent.keyboard('{Enter}')

    const steps = [
      { key: '{ArrowDown}', highlightedOption: 'Banana' },
      { key: '{ArrowDown}', highlightedOption: 'Cherry' },
      { key: '{ArrowUp}', highlightedOption: 'Banana' },
      { key: '{End}', highlightedOption: 'Honeydew' },
      { key: '{ArrowDown}', highlightedOption: 'Honeydew' }, // Stops at the last option
      { key: '{Home}', highlightedOption: 'Apple' },
      { key: '{ArrowUp}', highlightedOption: 'Apple' }, // Stops at the first option
    ]
    for (const { key, highlightedOption } of steps) {
      await userEvent.keyboard(key)
      await expect(getHighlightedOption(trigger)).toHaveTextContent(highlightedOption)
    }

    // Moving the highlight doesn't choose anything
    await expect(trigger).toHaveFocus()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}

export const ChoosesWithKeyboard: Story = {
  tags: ['!autodocs'],
  decorators: [singleInputDecorator],
  args: { id: 'select-keyboard-choose' },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Favourite fruit' })
    await userEvent.tab()

    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}')
    await expect(args.onChange).toHaveBeenLastCalledWith('banana')
    await expect(trigger).toHaveTextContent('Banana')
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
    await expect(trigger).toHaveFocus()

    // Reopening starts from the chosen option
    await userEvent.keyboard('[Space]')
    await expect(getHighlightedOption(trigger)).toHaveTextContent('Banana')
    await userEvent.keyboard('{ArrowDown}[Space]')
    await expect(args.onChange).toHaveBeenLastCalledWith('cherry')
    await expect(trigger).toHaveTextContent('Cherry')
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
    await expect(trigger).toHaveFocus()

    await expect(args.onChange).toHaveBeenCalledTimes(2)
  },
}

export const ClosesWithoutChoosing: Story = {
  tags: ['!autodocs'],
  decorators: [singleInputDecorator],
  args: { id: 'select-close' },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Favourite fruit' })

    /** Opens the list and highlights an option, so closing could choose it by mistake. */
    const openAndHighlightOption = async () => {
      await userEvent.click(trigger)
      await userEvent.keyboard('{ArrowDown}')
      await expect(getHighlightedOption(trigger)).toHaveTextContent('Banana')
      await expect(canvas.queryByRole('option', { selected: true })).not.toBeInTheDocument()
    }
    const expectClosedWithoutValue = async () => {
      await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument()
      await expect(canvas.getByText('Select a fruit')).toBeVisible()
      await expect(trigger).toHaveTextContent(/^Select a fruit$/)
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
