import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, userEvent, waitFor } from 'storybook/test'
import { Pill } from './pill'

const meta = {
  title: 'Data Display/Pill',
  component: Pill,
  args: {
    label: 'Pill text',
  },
  argTypes: {
    onDismiss: { action: 'dismissed' },
  },
} satisfies Meta<typeof Pill>

export default meta
type Story = StoryObj<typeof meta>

const longLabel = 'A very long name that does not fit'

/** Container too narrow for `longLabel`. */
const withNarrowContainer: Decorator = Story => (
  <div style={{ width: '120px' }}>
    <Story />
  </div>
)

export const Dismissible: Story = {}

// Rendered without `onDismiss` so no dismiss button appears
export const Static: Story = {
  render: ({ label }) => <Pill label={label} />,
}

/** Pills removed by the parent when their dismiss button is pressed. */
export const RemovableList: Story = {
  parameters: { controls: { disable: true } },
  render: function RemovableListStory() {
    const [names, setNames] = useState(['Alex', 'Sam', 'Jordan', 'A longer name that still fits'])
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '320px' }}>
        {names.map(name => (
          <Pill key={name} label={name} onDismiss={() => setNames(current => current.filter(existingName => existingName !== name))} />
        ))}
      </div>
    )
  },
}

/** Layout test: the label hides overflow to truncate long names, which must not cut off letters like "g" and "y". */
export const FitsTallLetters: Story = {
  tags: ['!autodocs'],
  args: { label: 'Peggy Jay' },
  play: async ({ args, canvas }) => {
    const label = canvas.getByText(args.label)
    await expect(label.scrollHeight).toBeLessThanOrEqual(label.clientHeight)
    await expect(label.parentElement?.offsetHeight).toBe(24) // Figma's pill height
  },
}

/** Layout test: a label wider than the available space is truncated, keeping the pill in its container and the dismiss button visible. */
export const TruncatesLongLabel: Story = {
  tags: ['!autodocs'],
  args: { label: longLabel },
  decorators: [withNarrowContainer],
  play: async ({ args, canvas }) => {
    const label = canvas.getByText(args.label)
    const pill = label.parentElement!
    const dismissButton = canvas.getByRole('button', { name: `Remove ${args.label}` })

    await expect(label.scrollWidth).toBeGreaterThan(label.clientWidth)
    await expect(getComputedStyle(label).textOverflow).toBe('ellipsis')
    await expect(pill.offsetWidth).toBeLessThanOrEqual(120)
    await expect(pill.offsetHeight).toBe(24) // Stays on one line
    await expect(dismissButton.offsetWidth).toBe(24) // Not squashed by the long label
    await expect(dismissButton.getBoundingClientRect().right).toBeLessThanOrEqual(pill.getBoundingClientRect().right)
  },
}

/** Hovering a truncated pill shows its full label until the pointer leaves or Escape is pressed. */
export const TooltipOnHover: Story = {
  tags: ['!autodocs'],
  args: { label: longLabel },
  decorators: [withNarrowContainer],
  play: async ({ args, canvas }) => {
    const label = canvas.getByText(args.label)
    const pill = label.parentElement!
    await waitFor(() => expect(label).toHaveAttribute('tabindex', '-1')) // Truncation has been measured
    await expect(canvas.getAllByText(args.label)).toHaveLength(1)

    await userEvent.hover(pill)
    const tooltip = canvas.getAllByText(args.label)[1]
    await expect(tooltip).toBeVisible()
    await expect(tooltip.scrollWidth).toBeLessThanOrEqual(tooltip.clientWidth) // Shows the whole label
    await expect(tooltip.offsetWidth).toBeLessThanOrEqual(120)

    await userEvent.hover(tooltip)
    await expect(tooltip).toBeInTheDocument()

    await userEvent.keyboard('{Escape}')
    await expect(tooltip).not.toBeInTheDocument()

    await userEvent.unhover(pill)
    await userEvent.hover(pill)
    await expect(canvas.getAllByText(args.label)).toHaveLength(2)
    await userEvent.unhover(pill)
    await expect(canvas.getAllByText(args.label)).toHaveLength(1)
  },
}

/** Focusing the dismiss button shows the full label, without adding a second tab stop. */
export const TooltipOnDismissFocus: Story = {
  tags: ['!autodocs'],
  args: { label: longLabel },
  decorators: [withNarrowContainer],
  play: async ({ args, canvas }) => {
    await waitFor(() => expect(canvas.getByText(args.label)).toHaveAttribute('tabindex', '-1'))

    await userEvent.tab()
    await expect(canvas.getByRole('button')).toHaveFocus()
    await expect(canvas.getAllByText(args.label)).toHaveLength(2)
  },
}

/** Without a dismiss button, the truncated label itself can be focused to show the tooltip. Ends with the tooltip open. */
export const TooltipOnLabelFocus: Story = {
  tags: ['!autodocs'],
  args: { label: longLabel },
  decorators: [withNarrowContainer],
  render: ({ label }) => <Pill label={label} />,
  play: async ({ args, canvas }) => {
    const label = canvas.getByText(args.label)
    await waitFor(() => expect(label).toHaveAttribute('tabindex', '0'))

    await userEvent.tab()
    await expect(label).toHaveFocus()
    await expect(canvas.getAllByText(args.label)).toHaveLength(2)
  },
}

/** A label that fits gets no tooltip and no extra tab stop. */
export const NoTooltipWhenLabelFits: Story = {
  tags: ['!autodocs'],
  render: ({ label }) => <Pill label={label} />,
  play: async ({ args, canvas }) => {
    const label = canvas.getByText(args.label)
    await userEvent.hover(label)
    await expect(canvas.getAllByText(args.label)).toHaveLength(1)
    await expect(label).not.toHaveAttribute('tabindex')
  },
}
