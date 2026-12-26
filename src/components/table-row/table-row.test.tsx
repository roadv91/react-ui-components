import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TableRow, type TableRowProps } from './table-row'

const renderRow = (props: TableRowProps) => render(<table><tbody><TableRow {...props} /></tbody></table>)

describe('TableRow', () => {
  it('numbers a person and uses the name as the row header', () => {
    renderRow({ type: 'people', index: 3, label: 'Alex' })

    expect(screen.getByRole('rowheader', { name: 'Alex' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: '3.' })).toBeInTheDocument()
  })

  it.each(['items-cost', 'person-share'] as const)('shows the amount in a %s row', type => {
    renderRow({ type, label: 'Pizza', amount: '$12.25' })

    expect(screen.getByRole('cell', { name: '$12.25' })).toBeInTheDocument()
  })

  it('has no delete button without onDelete', () => {
    renderRow({ type: 'items-cost', label: 'Pizza', amount: '$12.25' })

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('calls onDelete when the delete button is pressed', async () => {
    const handleDelete = vi.fn()
    renderRow({ type: 'people', index: 1, label: 'Alex', onDelete: handleDelete })

    await userEvent.click(screen.getByRole('button', { name: 'Delete Alex' }))

    expect(handleDelete).toHaveBeenCalledOnce()
  })

  it('supports a custom delete label', () => {
    renderRow({ type: 'items-cost', label: 'Pizza', amount: '$12.25', onDelete: vi.fn(), deleteLabel: 'Remove Pizza from the bill' })

    expect(screen.getByRole('button', { name: 'Remove Pizza from the bill' })).toBeInTheDocument()
  })
})
