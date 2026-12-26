import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect } from 'storybook/test'
import { OptionCard } from './option-card'
import { iconComponentsMap } from '@/components/icon/features/icon-components-map'
import { getViewportStorySettings, type TestViewport } from '@/shared/stories/viewport-story-settings'

const meta = {
  title: 'Inputs/Option Card',
  component: OptionCard,
  decorators: [Story => <div style={{ maxWidth: '480px', padding: '16px', backgroundColor: 'var(--semantic-page-bg)' }}><Story /></div>],
  args: {
    name: 'option-card-default',
    value: 'card',
    title: 'Card Title',
    description: 'Card Description - placeholder text',
    icon: 'Invoice',
    disabled: false,
  },
  argTypes: {
    icon: { control: 'select', options: Object.keys(iconComponentsMap) },
    onChange: { action: 'changed' },
  },
} satisfies Meta<typeof OptionCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Selected: Story = {
  args: { name: 'selected', defaultChecked: true },
}

/** How the cards are used on the Home Page: one question, two choices, controlled selection. */
export const SplitMethodGroup: Story = {
  parameters: { controls: { disable: true } },
  render: function SplitMethodGroupStory() {
    const [splitMethod, setSplitMethod] = useState('')
    return (
      <fieldset style={{ display: 'flex', flexDirection: 'column', gap: '20px', border: 'none', margin: 0, padding: 0 }}>
        <legend style={{ marginBottom: '20px', fontFamily: 'Open Sans, sans-serif', fontSize: '20px' }}>
          How do you want to split the bill?
        </legend>
        <OptionCard
          name="split-method"
          value="even"
          icon="UsersThree"
          title="Even Split"
          description="Divide equally among everyone"
          checked={splitMethod === 'even'}
          onChange={event => setSplitMethod(event.target.value)}
        />
        <OptionCard
          name="split-method"
          value="by-item"
          icon="Invoice"
          title="Split by Item"
          description="Assign item(s) to people"
          checked={splitMethod === 'by-item'}
          onChange={event => setSplitMethod(event.target.value)}
        />
      </fieldset>
    )
  },
}

/** Interaction test. Left out of the Docs page because it changes the selection as soon as it renders. */
export const SelectsOneCardAtATime: Story = {
  ...SplitMethodGroup,
  tags: ['!autodocs'],
  play: async ({ canvas, userEvent }) => {
    const evenSplit = canvas.getByRole('radio', { name: /Even Split/ })
    const splitByItem = canvas.getByRole('radio', { name: /Split by Item/ })
    await expect(evenSplit).toHaveAccessibleDescription('Divide equally among everyone')

    await userEvent.click(canvas.getByText('Even Split')) // The whole card is clickable, not just the hidden radio
    await expect(evenSplit).toBeChecked()

    await userEvent.keyboard('{ArrowDown}')
    await expect(splitByItem).toHaveFocus()
    await expect(splitByItem).toBeChecked()
    await expect(evenSplit).not.toBeChecked()
  },
}

/** Builds a story that renders one card at a fixed viewport and checks how wide its content can grow. */
const createViewportStory = (viewport: TestViewport, expectedContentMaxWidth: string): Story => ({
  ...getViewportStorySettings(viewport),
  args: { name: `option-card-${viewport}` },
  play: async ({ args, canvas }) => {
    await expect(canvas.getByText(args.title).parentElement).toHaveStyle({ maxWidth: expectedContentMaxWidth })
  },
})

export const Mobile: Story = createViewportStory('mobile1', '260px')

export const Desktop: Story = createViewportStory('desktop', '400px')
