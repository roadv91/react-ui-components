import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { useState, type CSSProperties } from 'react'
import { CurrencyInput } from './currency-input'

const singleInputDecorator: Decorator = Story => <div style={{ width: '240px' }}><Story /></div>

const meta = {
  title: 'Inputs/Currency Input',
  component: CurrencyInput,
  args: {
    id: 'currency-playground',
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

export const Playground: Story = {
  decorators: [singleInputDecorator],
}

/** Shows the plain number string that `onChange` receives. */
export const Controlled: Story = {
  decorators: [singleInputDecorator],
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
  decorators: [singleInputDecorator],
  args: { id: 'currency-error', initialValue: '0.00', errorMessage: 'Please enter an amount greater than $0.' },
}

const cellStyle: CSSProperties = { display: 'flex', flexDirection: 'column', gap: '4px' }
const headingStyle: CSSProperties = { fontSize: '11px', fontFamily: 'Open Sans, sans-serif', color: '#8f8f8f', textTransform: 'uppercase', letterSpacing: '0.05em' }

const stateRows = [
  { key: 'default', heading: 'Default', props: { description: 'Helper description' } },
  { key: 'filled', heading: 'Filled', props: { initialValue: '23.60' } },
  { key: 'error', heading: 'Error', props: { initialValue: '0.00', errorMessage: 'Please enter an amount greater than $0.' } },
  { key: 'disabled', heading: 'Disabled', props: { initialValue: '12.25', disabled: true } },
] as const

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 200px)', gap: '32px', alignItems: 'start' }}>
      {stateRows.map(row => <span key={row.key} style={headingStyle}>{row.heading}</span>)}
      {(['md', 'sm'] as const).flatMap(size => stateRows.map(row => (
        <div key={`${size}-${row.key}`} style={cellStyle}>
          <span style={headingStyle}>{size}</span>
          <CurrencyInput id={`currency-${size}-${row.key}`} size={size} label="Cost of item" placeholder="$0.00" {...row.props} />
        </div>
      )))}
    </div>
  ),
}
