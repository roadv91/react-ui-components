import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { FormInput } from './form-input'
import { FormProvider, useForm, useFormContext, type ErrorCallback } from '@/hooks/use-form-context'
import { TextInput } from '@/components/text-input/text-input'

const requireName: ErrorCallback = value => value === '' ? 'Enter a name.' : ''
const requireShortName: ErrorCallback = value => value.length > 5 ? 'Use 5 characters or fewer.' : ''
const requireCost: ErrorCallback = value => value === '' ? 'Enter a cost.' : ''

interface TestFormProps {
  onSuccess?: (values: Record<string, string>) => void
  onError?: (errorMessages: Record<string, string>) => void
  initialName?: string
  showCost?: boolean
}

const TestForm = ({ onSuccess = vi.fn(), onError = vi.fn(), initialName, showCost = true }: TestFormProps) => {
  const formState = useForm()
  return (
    <FormProvider {...formState} handleFormSuccess={onSuccess} handleFormError={onError}>
      <FormInput component={TextInput} id="name" label="Name" initialValue={initialName} errorCallbacks={[requireName, requireShortName]} />
      {showCost && <FormInput component={TextInput} id="cost" label="Cost" errorCallbacks={[requireCost]} />}
      <button type="submit">Add</button>
      <p>Dirty: {String(formState.isFormDirty)}</p>
    </FormProvider>
  )
}

describe('FormInput', () => {
  it('shows an error only after leaving the field, then re-checks on every change', async () => {
    render(<TestForm />)
    const nameInput = screen.getByLabelText('Name')

    await userEvent.click(nameInput)
    expect(screen.queryByText('Enter a name.')).not.toBeInTheDocument()

    await userEvent.tab()
    expect(nameInput).toHaveAccessibleDescription('Enter a name.')
    expect(nameInput).toBeInvalid()

    await userEvent.type(nameInput, 'Pizza')
    expect(nameInput).not.toHaveAccessibleDescription()

    await userEvent.type(nameInput, 's') // Not re-checked until blur, because no error is showing
    expect(nameInput).not.toHaveAccessibleDescription()
    await userEvent.tab()
    expect(nameInput).toHaveAccessibleDescription('Use 5 characters or fewer.')
  })

  it('reports only failing inputs on submit and focuses the first one', async () => {
    const handleSuccess = vi.fn()
    const handleError = vi.fn()
    render(<TestForm initialName="Pizza" onSuccess={handleSuccess} onError={handleError} />)

    await userEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(handleError).toHaveBeenCalledExactlyOnceWith({ cost: 'Enter a cost.' })
    expect(handleSuccess).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Cost')).toHaveFocus()
  })

  it('submits every value when all inputs are valid', async () => {
    const handleSuccess = vi.fn()
    const handleError = vi.fn()
    render(<TestForm onSuccess={handleSuccess} onError={handleError} />)

    await userEvent.type(screen.getByLabelText('Name'), 'Pizza')
    await userEvent.type(screen.getByLabelText('Cost'), '12{Enter}')

    expect(handleSuccess).toHaveBeenCalledExactlyOnceWith({ name: 'Pizza', cost: '12' })
    expect(handleError).not.toHaveBeenCalled()
  })

  it('becomes dirty when a value changes, not when it is only initialized', async () => {
    render(<TestForm initialName="Pizza" />)
    expect(screen.getByLabelText('Name')).toHaveValue('Pizza')
    expect(screen.getByText('Dirty: false')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('Cost'), '1')

    expect(screen.getByText('Dirty: true')).toBeInTheDocument()
  })

  it('drops an input from the form when it unmounts', async () => {
    const handleSuccess = vi.fn()
    const { rerender } = render(<TestForm initialName="Pizza" onSuccess={handleSuccess} />)

    rerender(<TestForm initialName="Pizza" onSuccess={handleSuccess} showCost={false} />)
    await userEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(handleSuccess).toHaveBeenCalledExactlyOnceWith({ name: 'Pizza' })
  })
})

describe('useFormContext', () => {
  it('throws a helpful error outside a FormProvider', () => {
    const ComponentOutsideForm = () => {
      useFormContext()
      return null
    }
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {}) // React logs the thrown error

    expect(() => render(<ComponentOutsideForm />)).toThrow('useFormContext must be used within a FormProvider')
    consoleError.mockRestore()
  })
})
