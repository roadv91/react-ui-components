import { useEffect, useRef, type ComponentType, type FocusEvent } from 'react'
import { useFormContext, type ErrorCallback } from '@/hooks/use-form-context'
import styles from './styles/form-input.module.scss'

/** Minimum props an input component needs so `FormInput` can connect it to form state. */
interface FormConnectableProps {
  id: string
  value?: string
  initialValue?: string
  onChange?: (value: string) => void
  errorMessage?: string
}

/** Props that `FormInput` supplies to the wrapped input from form state. */
type FormControlledPropNames = 'value' | 'initialValue' | 'onChange' | 'errorMessage'

export type FormInputProps<InputComponentProps extends FormConnectableProps> =
  Omit<InputComponentProps, FormControlledPropNames> & {
    /**
     * The input component to render, e.g. `TextInput`, `CurrencyInput`, `SelectInput`.
     */
    component: ComponentType<InputComponentProps>
    /**
     * Validation callbacks, run in order — the first non-empty message is shown.
     * Read once when the input mounts.
     */
    errorCallbacks?: ErrorCallback[]
    /**
     * Starting value. Read once when the input mounts.
     */
    initialValue?: string
  }

/**
 * Connects any library input to the nearest `FormProvider`. The input's value, `onChange` and
 * `errorMessage` come from form state; every other prop is passed straight through.
 *
 * Validation runs when focus leaves the input, again on every change while an error is shown,
 * and for all inputs on submit.
 *
 * @example
 * <FormInput
 *   component={TextInput}
 *   id="item-name"
 *   label="Name of item"
 *   errorCallbacks={[value => value.trim() === '' ? 'Please enter a name.' : '']}
 * />
 *
 * @param props - {@link FormInputProps}
 */
export const FormInput = <InputComponentProps extends FormConnectableProps>({
  component: InputComponent,
  errorCallbacks,
  initialValue,
  ...inputComponentProps
}: FormInputProps<InputComponentProps>) => {
  const { values, errorMessages, registerInput, deregisterInput, setInputValue, validateInputValue } = useFormContext()
  const { id: inputId } = inputComponentProps
  // Registration options are read once at mount, so new array/function identities on re-render don't re-register
  const registrationOptions = useRef({ errorCallbacks, initialValue })

  // Side effect: adds this input to form state on mount and removes it on unmount
  useEffect(() => {
    registerInput(inputId, registrationOptions.current)
    return () => deregisterInput(inputId)
  }, [inputId, registerInput, deregisterInput])

  /** Validates only when focus leaves the whole field (not when it moves within it, e.g. into a dropdown). */
  const handleFieldBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) validateInputValue(inputId)
  }

  // Safe cast: these are the wrapped input's own props with the form-controlled ones added back.
  // TypeScript can't prove `Omit<P, K> & Pick<P, K>` equals a generic `P`, hence `unknown`.
  const connectedProps = {
    ...inputComponentProps,
    value: values[inputId] ?? initialValue ?? '',
    onChange: (newValue: string) => setInputValue(inputId, newValue),
    errorMessage: errorMessages[inputId] || undefined,
  } as unknown as InputComponentProps

  return (
    <div className={styles['form-input']} onBlur={handleFieldBlur}>
      <InputComponent {...connectedProps} />
    </div>
  )
}
