import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordInput, type PasswordInputProps } from './password-input'
import { InputStatesGrid, type InputStateExample } from '@/shared/stories/input-states-grid'
import { createSingleInputDecorator } from '@/shared/stories/single-input-decorator'

const meta = {
  title: 'Inputs/Password Input',
  component: PasswordInput,
  // TODO: known WCAG color-contrast failure from the Figma colors: input helper text color (2.54:1).
  // Reported as a warning until the colors change; switch back to the global 'error' then.
  parameters: { a11y: { test: 'todo' } },
  args: {
    id: 'password-input-default',
    label: 'Password',
    placeholder: 'Enter password',
    description: 'Helper description',
    errorMessage: '',
    required: false,
    showRequiredIndicator: true,
    disabled: false,
    size: 'md',
    allowToggle: true,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    onChange: { action: 'changed' },
  },
} satisfies Meta<typeof PasswordInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  decorators: [createSingleInputDecorator()],
}

const passwordInputStates: InputStateExample<PasswordInputProps>[] = [
  { key: 'default', heading: 'Default', props: { placeholder: 'Enter password', description: 'Helper description' } },
  { key: 'required', heading: 'Required', props: { placeholder: 'Enter password', description: 'Helper description', required: true } },
  { key: 'error', heading: 'Error', props: { placeholder: 'Enter password', errorMessage: 'Password is required' } },
  { key: 'disabled', heading: 'Disabled', props: { initialValue: 'hunter2', description: 'Helper description', disabled: true } },
]

export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <InputStatesGrid
      states={passwordInputStates}
      renderInput={(inputId, size, stateProps) => <PasswordInput id={inputId} size={size} label="Password" {...stateProps} />}
    />
  ),
}
