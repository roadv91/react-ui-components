import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { FormInput } from './form-input'
import { useForm, FormProvider, type ErrorCallback } from '@/hooks/use-form-context'
import { TextInput } from '@/components/text-input/text-input'
import { NumberInput } from '@/components/number-input/number-input'
import { Button } from '@/components/button/button'

const meta = {
  title: 'Forms/Form Input',
  // TODO: known WCAG color-contrast failure from the Figma colors: input helper text and placeholder color (2.54:1).
  // Reported as a warning until the colors change; switch back to the global 'error' then.
  parameters: { controls: { disable: true }, a11y: { test: 'todo' } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const requireValue = (message: string): ErrorCallback => value => value.trim() === '' ? message : ''
const requireAmountAboveZero: ErrorCallback = value => Number(value) > 0 ? '' : 'Please enter an amount greater than $0.'

/**
 * Mirrors the "Add item" step of Split by Item: errors appear when you leave a field,
 * clear as soon as you fix them, and all fields are checked on submit (focus moves to the
 * first invalid field).
 */
export const AddItemForm: Story = {
  render: function AddItemFormStory() {
    const formState = useForm()
    const [submissionResult, setSubmissionResult] = useState('')

    return (
      <div style={{ maxWidth: '320px', fontFamily: 'Open Sans, sans-serif' }}>
        <FormProvider
          {...formState}
          aria-label="Add item"
          handleFormSuccess={values => setSubmissionResult(`Submitted: ${JSON.stringify(values)}`)}
          handleFormError={errorMessages => setSubmissionResult(`Errors: ${JSON.stringify(errorMessages)}`)}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <FormInput
              component={TextInput}
              id="item-name"
              label="Name of item"
              description="Enter items one by one. You can enter up to 100 items."
              required
              errorCallbacks={[requireValue('Please enter the name of the item.')]}
            />
            <FormInput
              component={NumberInput}
              id="item-cost"
              label="Cost of item"
              placeholder="0.00"
              maxDecimals={2}
              allowNegative={false}
              required
              errorCallbacks={[requireValue('Please enter the cost of the item.'), requireAmountAboveZero]}
            />
            <FormInput component={TextInput} id="item-note" label="Note (optional)" />
            <Button type="submit" variant="secondary" size="sm">Add</Button>
          </div>
        </FormProvider>
        <p style={{ fontSize: '12px' }}>Form dirty: {String(formState.isFormDirty)}</p>
        <p role="status" style={{ fontSize: '12px', overflowWrap: 'anywhere' }}>{submissionResult}</p>
      </div>
    )
  },
}
