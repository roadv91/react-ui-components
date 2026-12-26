import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Header } from './header'

describe('Header', () => {
  it('shows both buttons by default and calls the matching handler', async () => {
    const handleBack = vi.fn()
    const handleHome = vi.fn()
    render(<Header onBack={handleBack} onHome={handleHome} />)

    await userEvent.click(screen.getByRole('button', { name: 'Go back' }))
    expect(handleBack).toHaveBeenCalledOnce()
    expect(handleHome).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: 'Go to home page' }))
    expect(handleBack).toHaveBeenCalledOnce()
    expect(handleHome).toHaveBeenCalledOnce()
  })

  it('hides the back button', () => {
    render(<Header showBack={false} />)

    expect(screen.queryByRole('button', { name: 'Go back' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to home page' })).toBeInTheDocument()
  })

  it('hides the home button', () => {
    render(<Header showHome={false} />)

    expect(screen.getByRole('button', { name: 'Go back' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Go to home page' })).not.toBeInTheDocument()
  })

  it('supports custom accessible names', () => {
    render(<Header backLabel="Back to items" homeLabel="Start over" />)

    expect(screen.getByRole('button', { name: 'Back to items' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Start over' })).toBeInTheDocument()
  })
})
