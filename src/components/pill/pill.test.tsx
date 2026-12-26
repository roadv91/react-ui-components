import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Pill } from './pill'

describe('Pill', () => {
  it('has no dismiss button without onDismiss', () => {
    render(<Pill label="Alex" />)

    expect(screen.getByText('Alex')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('calls onDismiss and leaves removal to the parent', async () => {
    const handleDismiss = vi.fn()
    render(<Pill label="Alex" onDismiss={handleDismiss} />)

    await userEvent.click(screen.getByRole('button', { name: 'Remove Alex' }))

    expect(handleDismiss).toHaveBeenCalledOnce()
    expect(screen.getByText('Alex')).toBeInTheDocument()
  })

  it('supports a custom dismiss label', () => {
    render(<Pill label="Alex" onDismiss={vi.fn()} dismissLabel="Remove Alex from Pizza" />)

    expect(screen.getByRole('button', { name: 'Remove Alex from Pizza' })).toBeInTheDocument()
  })
})
