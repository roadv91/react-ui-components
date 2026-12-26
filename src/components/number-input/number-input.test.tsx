import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { NumberInput } from './number-input'

describe('NumberInput', () => {
  it('trims extra decimals to maxDecimals', async () => {
    const handleChange = vi.fn()
    render(<NumberInput id="cost" label="Cost" maxDecimals={2} onChange={handleChange} />)

    await userEvent.type(screen.getByLabelText('Cost'), '1.239')

    expect(screen.getByLabelText('Cost')).toHaveValue(1.23)
    expect(handleChange).toHaveBeenLastCalledWith('1.23')
  })

  it('blocks the minus key when negatives are not allowed', async () => {
    render(<NumberInput id="cost" label="Cost" allowNegative={false} />)

    await userEvent.type(screen.getByLabelText('Cost'), '-5')

    expect(screen.getByLabelText('Cost')).toHaveValue(5)
  })
})
