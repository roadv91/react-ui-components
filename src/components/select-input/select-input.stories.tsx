import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties } from 'react'
import { SelectInput } from './select-input'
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
  args: {
    id: 'select-playground',
    label: 'Favourite fruit',
    placeholder: 'Select a fruit',
    description: 'Helper description',
    errorMessage: '',
    required: false,
    showRequiredIndicator: true,
    disabled: false,
    size: 'md',
    options: fruitOptions,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    options: { control: false },
  },
} satisfies Meta<typeof SelectInput>

export default meta
type Story = StoryObj<typeof meta>

// Fixed width + room below for the open dropdown
const singleInputDecorator: Decorator = Story => <div style={{ width: '240px', minHeight: '280px' }}><Story /></div>

export const Playground: Story = {
  decorators: [singleInputDecorator],
}

export const WithInitialValue: Story = {
  decorators: [singleInputDecorator],
  args: { id: 'select-initial', initialValue: 'cherry' },
}

const cellStyle: CSSProperties = { display: 'flex', flexDirection: 'column', gap: '4px' }
const headingStyle: CSSProperties = { fontSize: '11px', fontFamily: 'Open Sans, sans-serif', color: '#8f8f8f', textTransform: 'uppercase', letterSpacing: '0.05em' }

const stateRows = [
  { key: 'default', heading: 'Default', props: { description: 'Helper description' } },
  { key: 'required', heading: 'Required', props: { description: 'Helper description', required: true } },
  { key: 'error', heading: 'Error', props: { errorMessage: 'Please select a fruit' } },
  { key: 'disabled', heading: 'Disabled', props: { description: 'Helper description', initialValue: 'apple', disabled: true } },
] as const

export const AllStates: Story = {
  decorators: [Story => <div style={{ padding: '16px' }}><Story /></div>],
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 200px)', gap: '32px', alignItems: 'start' }}>
      {stateRows.map(row => <span key={row.key} style={headingStyle}>{row.heading}</span>)}
      {(['md', 'sm'] as const).flatMap(size => stateRows.map(row => (
        <div key={`${size}-${row.key}`} style={cellStyle}>
          <span style={headingStyle}>{size}</span>
          <SelectInput id={`${size}-${row.key}`} size={size} label="Fruit" placeholder="Select a fruit" options={fruitOptions} {...row.props} />
        </div>
      )))}
    </div>
  ),
}
