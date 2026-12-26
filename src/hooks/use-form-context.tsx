import { createContext, useCallback, useContext, useMemo, useState, type FC, type FormEvent, type ReactNode } from "react"

/** Validation function for a form input. Return an empty string if valid, or an error message string if invalid. */
export type ErrorCallback = (value: string) => string

interface InputState {
  value: string
  errorMessage: string
  isDirty: boolean
  errorCallbacks: ErrorCallback[]
}

type FormInputStatesMap = Record<string, InputState>

/** Options passed when registering an input with the form. */
export interface RegisterInputOptions {
  /** Validation callbacks to run when the input is validated (on blur, on change while it shows an error, and on submit). */
  errorCallbacks?: ErrorCallback[]
  /** Initial value for the input. */
  initialValue?: string
}

interface FormContextType {
  /** Current value of every registered input, keyed by inputId. */
  values: Record<string, string>
  /** Current error message of every registered input, keyed by inputId. */
  errorMessages: Record<string, string>
  /** True as soon as any input has been modified. */
  isFormDirty: boolean
  /**
   * Updates the value of a registered input and marks it dirty. Re-runs validation only if the
   * input is already showing an error, so the error clears as soon as the user fixes it.
   */
  setInputValue: (inputId: string, value: string) => void
  /** Runs validation for one input and shows its error, if any. Called when the user leaves the input. */
  validateInputValue: (inputId: string) => void
  /** Registers an input with the form. No-op if the input is already registered. */
  registerInput: (inputId: string, options?: RegisterInputOptions) => void
  /** Removes an input from the form state. Call on unmount to keep form state clean. */
  deregisterInput: (inputId: string) => void
}

const FormContext = createContext<FormContextType | null>(null)

/** Returns the first error message produced by the input's callbacks, or an empty string when valid. */
const getValidationError = (value: string, errorCallbacks: ErrorCallback[]): string => {
  for (const callback of errorCallbacks) {
    const error = callback(value)
    if (error !== '') return error
  }
  return ''
}

const extractErrorMessages = (inputs: FormInputStatesMap): Record<string, string> =>
  Object.fromEntries(Object.entries(inputs).map(([id, input]) => [id, input.errorMessage]))

const extractValues = (inputs: FormInputStatesMap): Record<string, string> =>
  Object.fromEntries(Object.entries(inputs).map(([id, input]) => [id, input.value]))

/**
 * Sets up form state and logic. Spread the result into `FormProvider`; read `isFormDirty`,
 * `values` or `errorMessages` from it wherever you need them.
 * All returned functions keep the same identity between renders, so they are safe to use in
 * effect dependency arrays.
 *
 * @example
 * const formState = useForm()
 * <FormProvider {...formState} handleFormSuccess={...} handleFormError={...}>
 */
export const useForm = () => {
  const [inputs, setInputs] = useState<FormInputStatesMap>({})

  const registerInput = useCallback((inputId: string, options?: RegisterInputOptions) => {
    setInputs(previousInputs => {
      if (previousInputs[inputId]) return previousInputs
      return {
        ...previousInputs,
        [inputId]: {
          value: options?.initialValue ?? '',
          errorMessage: '',
          isDirty: false,
          errorCallbacks: options?.errorCallbacks ?? [],
        },
      }
    })
  }, [])

  const setInputValue = useCallback((inputId: string, value: string) => {
    setInputs(previousInputs => {
      const previousInput = previousInputs[inputId]
      if (!previousInput) return previousInputs
      return {
        ...previousInputs,
        [inputId]: {
          ...previousInput,
          value,
          isDirty: true,
          errorMessage: previousInput.errorMessage === '' ? '' : getValidationError(value, previousInput.errorCallbacks),
        },
      }
    })
  }, [])

  const validateInputValue = useCallback((inputId: string) => {
    setInputs(previousInputs => {
      const previousInput = previousInputs[inputId]
      if (!previousInput) return previousInputs
      const errorMessage = getValidationError(previousInput.value, previousInput.errorCallbacks)
      if (errorMessage === previousInput.errorMessage) return previousInputs // Avoids a re-render when nothing changed
      return { ...previousInputs, [inputId]: { ...previousInput, errorMessage } }
    })
  }, [])

  const deregisterInput = useCallback((inputId: string) => {
    setInputs(previousInputs => {
      const remainingInputs = { ...previousInputs }
      delete remainingInputs[inputId]
      return remainingInputs
    })
  }, [])

  /**
   * Validates all inputs, marks them all dirty, then calls `onSuccess` or `onError`,
   * depending on whether all inputs are valid or not.
   * Passed to `FormProvider` — not called directly by consumers.
   */
  const handleSubmit = useCallback((
    onSuccess: (values: Record<string, string>) => void,
    onError: (errorMessages: Record<string, string>) => void,
  ) => {
    const validatedInputs: FormInputStatesMap = {}
    const failedErrorMessages: Record<string, string> = {}

    for (const [inputId, input] of Object.entries(inputs)) {
      const errorMessage = getValidationError(input.value, input.errorCallbacks)
      if (errorMessage !== '') failedErrorMessages[inputId] = errorMessage
      validatedInputs[inputId] = { ...input, isDirty: true, errorMessage }
    }

    setInputs(validatedInputs)

    if (Object.keys(failedErrorMessages).length > 0) {
      onError(failedErrorMessages)
    } else {
      onSuccess(extractValues(validatedInputs))
    }
  }, [inputs])

  const values = useMemo(() => extractValues(inputs), [inputs])
  const errorMessages = useMemo(() => extractErrorMessages(inputs), [inputs])
  const isFormDirty = useMemo(() => Object.values(inputs).some(input => input.isDirty), [inputs])

  return { values, errorMessages, isFormDirty, registerInput, deregisterInput, setInputValue, validateInputValue, handleSubmit }
}

interface FormProviderProps extends FormContextType {
  /** Validates all inputs, marks them all dirty, then calls `onSuccess` or `onError`
   * depending on whether all inputs are valid or not. Passed to `FormProvider` — not
   * called directly by consumers.
   */
  handleSubmit: (
    onSuccess: (values: Record<string, string>) => void,
    onError: (errorMessages: Record<string, string>) => void,
  ) => void
  /** Called with all input values when the form is submitted with no validation errors. */
  handleFormSuccess: (values: Record<string, string>) => void
  /**
   * Called with only the errored inputs when the form is submitted with validation errors.
   * Focus moves to the first errored input automatically.
   */
  handleFormError: (errorMessages: Record<string, string>) => void
  /** Accessible name for the form. Recommended when the page has more than one form. */
  'aria-label'?: string
  /** Optional additional class names for the `<form>` element. */
  className?: string
  children: ReactNode
}

/**
 * Provides form context to all child inputs and wraps them in a `<form>` element.
 * Use with `useForm` to set up form state.
 *
 * Native browser validation is turned off (`noValidate`) so the form's own error messages are
 * shown instead of browser pop-ups. On a failed submit, focus moves to the first invalid input.
 *
 * @example
 * const formState = useForm()
 * <FormProvider {...formState} handleFormSuccess={...} handleFormError={...}>
 *   <FormInput component={TextInput} id="name" label="Name" />
 * </FormProvider>
 */
export const FormProvider: FC<FormProviderProps> = ({
  values,
  errorMessages,
  isFormDirty,
  registerInput,
  deregisterInput,
  setInputValue,
  validateInputValue,
  handleSubmit,
  handleFormSuccess,
  handleFormError,
  'aria-label': ariaLabel,
  className,
  children,
}) => {
  const contextValue = useMemo(
    () => ({ values, errorMessages, isFormDirty, registerInput, deregisterInput, setInputValue, validateInputValue }),
    [values, errorMessages, isFormDirty, registerInput, deregisterInput, setInputValue, validateInputValue],
  )

  /** Side effect: moves focus to the first invalid input so keyboard and screen reader users land on the problem. */
  const handleErrorAndFocusFirstInvalidInput = (failedErrorMessages: Record<string, string>) => {
    const [firstInvalidInputId] = Object.keys(failedErrorMessages)
    if (firstInvalidInputId) document.getElementById(firstInvalidInputId)?.focus()
    handleFormError(failedErrorMessages)
  }

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    handleSubmit(handleFormSuccess, handleErrorAndFocusFirstInvalidInput)
  }

  return (
    <FormContext.Provider value={contextValue}>
      <form noValidate aria-label={ariaLabel} className={className} onSubmit={handleFormSubmit}>
        {children}
      </form>
    </FormContext.Provider>
  )
}

/**
 * Returns the form context. Must be used within a `FormProvider`.
 * Used by `FormInput` to read and update form state.
 */
export const useFormContext = (): FormContextType => {
  const context = useContext(FormContext)
  if (!context) throw new Error('useFormContext must be used within a FormProvider')
  return context
}
