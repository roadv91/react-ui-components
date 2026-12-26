import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { TextInput, type TextInputProps } from './text-input'
import { InputStatesGrid, type InputStateExample } from '@/shared/stories/input-states-grid'

const singleInputDecorator: Decorator = Story => <div style={{ width: '240px' }}><Story /></div>

const meta = {
  title: 'Inputs/Text Input',
  component: TextInput,
  // TODO: known WCAG color-contrast failure from the Figma colors: input helper text color (2.54:1).
  // Reported as a warning until the colors change; switch back to the global 'error' then.
  parameters: { a11y: { test: 'todo' } },
  args: {
    id: 'text-input-default',
    label: 'Label',
    placeholder: 'Placeholder',
    description: 'Helper description',
    errorMessage: '',
    required: false,
    showRequiredIndicator: true,
    disabled: false,
    size: 'md',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    onChange: { action: 'changed' },
  },
} satisfies Meta<typeof TextInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  decorators: [singleInputDecorator],
}

const textInputStates: InputStateExample<TextInputProps>[] = [
  { key: 'default', heading: 'Default', props: { placeholder: 'Placeholder', description: 'Helper description' } },
  { key: 'required', heading: 'Required', props: { placeholder: 'Placeholder', description: 'Helper description', required: true } },
  { key: 'error', heading: 'Error', props: { placeholder: 'Placeholder', errorMessage: 'This field is required' } },
  { key: 'disabled', heading: 'Disabled', props: { initialValue: 'Disabled value', description: 'Helper description', disabled: true } },
]

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <InputStatesGrid
      states={textInputStates}
      renderInput={(inputId, size, stateProps) => <TextInput id={inputId} size={size} label="Label" {...stateProps} />}
    />
  ),
}
