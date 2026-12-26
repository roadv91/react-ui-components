import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CurrencyInput } from './currency-input'

describe('CurrencyInput', () => {
  it.each([
    { typed: '12.5', displayed: '$12.5' },
    { typed: '1a2-b', displayed: '$12' },
    { typed: '1.2.3', displayed: '$1.23' },
    { typed: '1.239', displayed: '$1.23' },
    { typed: '007', displayed: '$7' },
    { typed: '0.5', displayed: '$0.5' },
  ])('shows "$displayed" when "$typed" is typed', async ({ typed, displayed }) => {
    render(<CurrencyInput id="cost" label="Cost" />)

    await userEvent.type(screen.getByLabelText('Cost'), typed)

    expect(screen.getByLabelText('Cost')).toHaveValue(displayed)
  })

  it('pads decimals on blur and reports the amount without the symbol', async () => {
    const handleChange = vi.fn()
    const handleBlur = vi.fn()
    render(<CurrencyInput id="cost" label="Cost" onChange={handleChange} onBlur={handleBlur} />)

    await userEvent.type(screen.getByLabelText('Cost'), '12.5')
    expect(handleChange).toHaveBeenLastCalledWith('12.5')
    await userEvent.tab()

    expect(screen.getByLabelText('Cost')).toHaveValue('$12.50')
    expect(handleChange).toHaveBeenLastCalledWith('12.50')
    expect(handleBlur).toHaveBeenCalledOnce()
  })

  it('clears a lone decimal point on blur', async () => {
    render(<CurrencyInput id="cost" label="Cost" />)

    await userEvent.type(screen.getByLabelText('Cost'), '.')
    await userEvent.tab()

    expect(screen.getByLabelText('Cost')).toHaveValue('')
  })

  it('does not report a change when the amount is already formatted', async () => {
    const handleChange = vi.fn()
    render(<CurrencyInput id="cost" label="Cost" initialValue="12.50" onChange={handleChange} />)

    await userEvent.click(screen.getByLabelText('Cost'))
    await userEvent.tab()

    expect(handleChange).not.toHaveBeenCalled()
  })

  it('supports other symbols and ignores the decimal point when decimalPlaces is 0', async () => {
    render(<CurrencyInput id="cost" label="Cost" currencySymbol="¥" decimalPlaces={0} />)

    await userEvent.type(screen.getByLabelText('Cost'), '150.')
    await userEvent.tab()

    expect(screen.getByLabelText('Cost')).toHaveValue('¥150')
  })
})
