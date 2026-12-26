import { describe, expect, it } from 'vitest'
import { trimDecimals } from './trim-decimals'

describe('trimDecimals', () => {
  it.each([
    { numericValue: '12.345', maxDecimals: 2, expected: '12.34' }, // Trims, doesn't round
    { numericValue: '12.999', maxDecimals: 2, expected: '12.99' },
    { numericValue: '12.5', maxDecimals: 2, expected: '12.5' },
    { numericValue: '12.', maxDecimals: 2, expected: '12.' }, // Still typing the decimals
    { numericValue: '12.5', maxDecimals: 0, expected: '12' },
    { numericValue: '12', maxDecimals: 2, expected: '12' },
    { numericValue: '-1.239', maxDecimals: 2, expected: '-1.23' },
    { numericValue: '', maxDecimals: 2, expected: '' },
  ])('limits "$numericValue" to $maxDecimals decimals: "$expected"', ({ numericValue, maxDecimals, expected }) => {
    expect(trimDecimals(numericValue, maxDecimals)).toBe(expected)
  })
})
