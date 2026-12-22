import type { FC, FocusEvent } from 'react'
import { TextInput, type TextInputProps } from '@/components/text-input/text-input'
import { useInputState } from '@/shared/hooks/use-input-state'
import { trimDecimals } from '@/shared/utils/trim-decimals'

export interface CurrencyInputProps extends Omit<TextInputProps, 'inputMode'> {
  /**
   * Symbol shown before the amount. Display only — `value` and `onChange` never include it.
   * @default '$'
   */
  currencySymbol?: string
  /**
   * Number of digits allowed after the decimal point. The amount is padded to this many
   * digits when the input loses focus (e.g. `12.5` → `12.50`).
   * @default 2
   */
  decimalPlaces?: number
}

/**
 * Removes everything except digits and the first decimal point, limits decimal digits,
 * and drops leading zeros (`007` → `7`, but `0.5` stays).
 */
const sanitizeAmount = (rawInput: string, decimalPlaces: number): string => {
  const digitsAndDecimalPoints = rawInput.replace(/[^\d.]/g, '')
  const firstDecimalPointIndex = digitsAndDecimalPoints.indexOf('.')
  const singleDecimalPoint = firstDecimalPointIndex === -1
    ? digitsAndDecimalPoints
    : digitsAndDecimalPoints.slice(0, firstDecimalPointIndex + 1) + digitsAndDecimalPoints.slice(firstDecimalPointIndex + 1).replace(/\./g, '')
  return trimDecimals(singleDecimalPoint, decimalPlaces).replace(/^0+(?=\d)/, '')
}

/** Pads an amount to a fixed number of decimal places. A lone `.` becomes empty. */
const formatAmount = (amount: string, decimalPlaces: number): string =>
  amount === '' || amount === '.' ? '' : Number(amount).toFixed(decimalPlaces)

/**
 * Text input for money amounts, built on `TextInput`. Shows the currency symbol inside the
 * field, accepts only non-negative numbers, and pads decimals on blur. Uses
 * `inputMode="decimal"` so mobile devices show a numeric keypad.
 *
 * `value`, `initialValue` and `onChange` use the plain number string without the symbol
 * (e.g. `"12.50"`).
 *
 * @param props - {@link CurrencyInputProps}
 */
export const CurrencyInput: FC<CurrencyInputProps> = ({
  value,
  initialValue = '',
  onChange,
  onBlur: consumerOnBlur,
  currencySymbol = '$',
  decimalPlaces = 2,
  ...textInputProps
}) => {
  const { currentValue, handleChange } = useInputState(value, initialValue, onChange)

  /** Pads decimals once the user leaves the field, then runs the consumer's `onBlur`. */
  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    const formattedAmount = formatAmount(currentValue, decimalPlaces)
    if (formattedAmount !== currentValue) handleChange(formattedAmount)
    consumerOnBlur?.(event)
  }

  return (
    <TextInput
      {...textInputProps}
      inputMode="decimal"
      autoComplete="off"
      value={currentValue === '' ? '' : `${currencySymbol}${currentValue}`}
      onChange={(displayedText) => handleChange(sanitizeAmount(displayedText, decimalPlaces))}
      onBlur={handleBlur}
    />
  )
}
