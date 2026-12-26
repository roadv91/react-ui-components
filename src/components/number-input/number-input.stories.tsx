import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { NumberInput, type NumberInputProps } from './number-input'
import { InputStatesGrid, type InputStateExample } from '@/shared/stories/input-states-grid'

const singleInputDecorator: Decorator = Story => <div style={{ width: '240px' }}><Story /></div>

const meta = {
  title: 'Inputs/Number Input',
  component: NumberInput,
  // TODO: known WCAG color-contrast failure from the Figma colors: input helper text color (2.54:1).
  // Reported as a warning until the colors change; switch back to the global 'error' then.
  parameters: { a11y: { test: 'todo' } },
  args: {
    id: 'number-input-default',
    label: 'Label',
    placeholder: 'Placeholder',
    description: 'Helper description',
    errorMessage: '',
    required: false,
    showRequiredIndicator: true,
    disabled: false,
    size: 'md',
    allowNegative: true,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    maxDecimals: { control: 'number' },
    onChange: { action: 'changed' },
  },
} satisfies Meta<typeof NumberInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  decorators: [singleInputDecorator],
}

const numberInputStates: InputStateExample<NumberInputProps>[] = [
  { key: 'default', heading: 'Default', props: { placeholder: '0', description: 'Helper description' } },
  { key: 'required', heading: 'Required', props: { placeholder: '0', description: 'Helper description', required: true } },
  { key: 'error', heading: 'Error', props: { placeholder: '0', errorMessage: 'This field is required' } },
  { key: 'disabled', heading: 'Disabled', props: { initialValue: '42', description: 'Helper description', disabled: true } },
]

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <InputStatesGrid
      states={numberInputStates}
      renderInput={(inputId, size, stateProps) => <NumberInput id={inputId} size={size} label="Label" {...stateProps} />}
    />
  ),
}
