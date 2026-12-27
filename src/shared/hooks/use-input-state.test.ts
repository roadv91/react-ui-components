import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useInputState } from './use-input-state'

describe('useInputState', () => {
  it('manages its own value when uncontrolled', () => {
    const handleChange = vi.fn()
    const { result } = renderHook(() => useInputState<string>(undefined, 'apple', handleChange))
    expect(result.current.currentValue).toBe('apple')

    act(() => result.current.handleChange('banana'))

    expect(result.current.currentValue).toBe('banana')
    expect(handleChange).toHaveBeenCalledExactlyOnceWith('banana')
  })

  it('shows only the value it is given when controlled', () => {
    const handleChange = vi.fn()
    const { result, rerender } = renderHook(({ value }) => useInputState(value, 'ignored', handleChange), { initialProps: { value: 'apple' } })

    act(() => result.current.handleChange('banana'))
    expect(handleChange).toHaveBeenCalledExactlyOnceWith('banana')
    expect(result.current.currentValue).toBe('apple')

    rerender({ value: 'banana' })
    expect(result.current.currentValue).toBe('banana')
  })

  it('treats an empty string as a controlled value', () => {
    const { result } = renderHook(() => useInputState('', 'ignored'))

    expect(result.current.currentValue).toBe('')
  })

  it('supports array values', () => {
    const { result } = renderHook(() => useInputState<string[]>(undefined, ['apple']))

    act(() => result.current.handleChange(['apple', 'banana']))

    expect(result.current.currentValue).toEqual(['apple', 'banana'])
  })
})
