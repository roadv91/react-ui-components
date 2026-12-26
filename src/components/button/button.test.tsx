import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './button'

describe('Button', () => {
  it('renders its text as the accessible name', () => {
    render(<Button>Save bill</Button>)

    expect(screen.getByRole('button', { name: 'Save bill' })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Save bill</Button>)

    await userEvent.click(screen.getByRole('button', { name: 'Save bill' }))

    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick} disabled>Save bill</Button>)

    const button = screen.getByRole('button', { name: 'Save bill' })
    await userEvent.click(button)

    expect(button).toBeDisabled()
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('forwards native button attributes and keeps a consumer className', () => {
    render(<Button type="submit" className="consumer-class">Save bill</Button>)

    const button = screen.getByRole('button', { name: 'Save bill' })
    expect(button).toHaveAttribute('type', 'submit')
    expect(button).toHaveClass('consumer-class')
  })
})
