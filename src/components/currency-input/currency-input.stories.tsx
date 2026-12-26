import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { CurrencyInput, type CurrencyInputProps } from './currency-input'
import { InputStatesGrid, type InputStateExample } from '@/shared/stories/input-states-grid'
import { createSingleInputDecorator } from '@/shared/stories/single-input-decorator'

const meta = {
  title: 'Inputs/Currency Input',
  component: CurrencyInput,
  // TODO: known WCAG color-contrast failure from the Figma colors: input helper text and placeholder color (2.54:1).
  // Reported as a warning until the colors change; switch back to the global 'error' then.
  parameters: { a11y: { test: 'todo' } },
  args: {
    id: 'currency-input-default',
    label: 'Cost of item',
    placeholder: '$0.00',
    description: '',
    errorMessage: '',
    required: false,
    showRequiredIndicator: true,
    disabled: false,
    size: 'md',
    currencySymbol: '$',
    decimalPlaces: 2,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    onChange: { action: 'changed' },
  },
} satisfies Meta<typeof CurrencyInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  decorators: [createSingleInputDecorator()],
}

/** Shows the plain number string that `onChange` receives. */
export const Controlled: Story = {
  decorators: [createSingleInputDecorator()],
  parameters: { controls: { disable: true } },
  render: function ControlledStory() {
    const [amount, setAmount] = useState('')
    return (
      <>
        <CurrencyInput id="currency-controlled" label="Cost of item" placeholder="$0.00" value={amount} onChange={setAmount} />
        <p style={{ fontFamily: 'Open Sans, sans-serif', fontSize: '12px' }}>onChange value: {JSON.stringify(amount)}</p>
      </>
    )
  },
}

/** Matches the "Add $0 for cost error" screen in Figma. */
export const ZeroAmountError: Story = {
  decorators: [createSingleInputDecorator()],
  args: { id: 'currency-error', initialValue: '0.00', errorMessage: 'Please enter an amount greater than $0.' },
}

const currencyInputStates: InputStateExample<CurrencyInputProps>[] = [
  { key: 'default', heading: 'Default', props: { description: 'Helper description' } },
  { key: 'filled', heading: 'Filled', props: { initialValue: '23.60' } },
  { key: 'error', heading: 'Error', props: { initialValue: '0.00', errorMessage: 'Please enter an amount greater than $0.' } },
  { key: 'disabled', heading: 'Disabled', props: { initialValue: '12.25', disabled: true } },
]

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <InputStatesGrid
      states={currencyInputStates}
      renderInput={(inputId, size, stateProps) => <CurrencyInput id={`currency-${inputId}`} size={size} label="Cost of item" placeholder="$0.00" {...stateProps} />}
    />
  ),
}
