export type InputSize = 'md' | 'sm'

export interface SelectOption {
  id: string
  label: string
  value: string
}

/**
 * Visual and form-field props shared by all input-like components (text inputs, select, etc.).
 * Components that render a native <input> should extend BaseInputProps instead, which adds HTML input attributes on top.
 */
export interface FormFieldBaseProps {
  /** ID of the input element — links the label via `htmlFor` and wires up description/error accessibility. */
  id: string
  /** Controls the input value. If provided, the consumer manages state — `onChange` must also be provided, otherwise the input will be read-only. */
  value?: string
  /** Initial value for uncontrolled mode. Ignored when `value` is provided. */
  initialValue?: string
  /** Called with the new value whenever the input changes. */
  onChange?: (value: string) => void
  /** Label text rendered above the input and linked to it via `htmlFor`. */
  label?: string
  /** Hides the label visually but keeps it for screen readers. Use when the design has no visible label. @default false */
  hideLabel?: boolean
  /** Shows the required asterisk (*) next to the label. Only has effect when `required` is true. @default true */
  showRequiredIndicator?: boolean
  /** Helper text shown below the input. Hidden when `errorMessage` is set. */
  description?: string
  /** Error text shown below the input in red. Takes priority over `description`. */
  errorMessage?: string
  /** Controls the visual size of the input. @default 'md' */
  size?: InputSize
  /** Disables the input. */
  disabled?: boolean
  /** Marks the input as required (HTML attribute + ARIA). */
  required?: boolean
  /** Additional class name(s) to apply to the input element. */
  className?: string
}

/**
 * Base props for components backed by a native <input> element.
 * Extends FormFieldBaseProps and passes through any additional HTML input attribute.
 */
export interface BaseInputProps extends FormFieldBaseProps, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'id' | 'onChange' | 'size' | 'type' | 'value'> {}
