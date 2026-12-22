import { useState } from 'react'

/**
 * Manages controlled/uncontrolled state for input components.
 * When `value` is provided the input is externally controlled — internal state is ignored.
 * When `value` is omitted the input manages its own state, seeded by `initialValue`.
 * `onChange` is always called on every change regardless of mode.
 * Generic so multi-value inputs can store arrays; defaults to `string`.
 */
export const useInputState = <ValueType = string>(
  value: ValueType | undefined,
  initialValue: ValueType,
  onChange?: (value: ValueType) => void,
) => {
  const isExternallyControlled = value !== undefined
  const [internalValue, setInternalValue] = useState(initialValue)
  const currentValue = isExternallyControlled ? value : internalValue

  const handleChange = (newValue: ValueType) => {
    if (!isExternallyControlled) setInternalValue(newValue)
    onChange?.(newValue)
  }

  return { currentValue, handleChange }
}
