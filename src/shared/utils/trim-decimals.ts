/**
 * Limits a numeric string to `maxDecimals` digits after the decimal point.
 * `maxDecimals = 0` removes the decimal point entirely. Strings without a decimal point
 * are returned unchanged.
 *
 * @example
 * trimDecimals('12.345', 2) // '12.34'
 * trimDecimals('12.5', 0)   // '12'
 */
export const trimDecimals = (numericValue: string, maxDecimals: number): string => {
  const decimalPointIndex = numericValue.indexOf('.')
  if (decimalPointIndex === -1) return numericValue
  if (maxDecimals === 0) return numericValue.slice(0, decimalPointIndex)
  return numericValue.slice(0, decimalPointIndex + maxDecimals + 1)
}
