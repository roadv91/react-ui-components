import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { IconButton } from './icon-button'

describe('IconButton', () => {
  it('uses the label as its accessible name and does not submit forms by default', () => {
    render(<IconButton icon="Trash" label="Delete item" />)

    expect(screen.getByRole('button', { name: 'Delete item' })).toHaveAttribute('type', 'button')
  })

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn()
    render(<IconButton icon="Trash" label="Delete item" onClick={handleClick} />)

    await userEvent.click(screen.getByRole('button', { name: 'Delete item' }))

    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const handleClick = vi.fn()
    render(<IconButton icon="Trash" label="Delete item" onClick={handleClick} disabled />)

    await userEvent.click(screen.getByRole('button', { name: 'Delete item' }))

    expect(handleClick).not.toHaveBeenCalled()
  })

  it('keeps a consumer className', () => {
    render(<IconButton icon="Trash" label="Delete item" className="consumer-class" />)

    expect(screen.getByRole('button', { name: 'Delete item' })).toHaveClass('consumer-class')
  })
})
