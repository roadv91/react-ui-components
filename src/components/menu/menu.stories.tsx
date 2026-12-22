import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Menu, type MenuOptions } from './menu'

const meta = {
  title: 'Navigation/Menu',
  component: Menu,
  args: {
    options: [
      { label: 'Home', value: 'home' },
      { label: 'About', value: 'about' },
    ],
  },
} satisfies Meta<typeof Menu>

export default meta
type Story = StoryObj<typeof meta>

export const FewItems: Story = {}

export const ManyItems: Story = {
  args: {
    options: [
      { label: 'Dashboard', value: 'dashboard' },
      { label: 'Profile', value: 'profile' },
      { label: 'Settings', value: 'settings' },
      { label: 'Notifications', value: 'notifications' },
      { label: 'Help', value: 'help' },
      { label: 'Sign Out', value: 'sign-out' },
    ],
  },
}

const clickableMenuOptions: MenuOptions[] = [
  { label: 'Option One', value: 'option-one' },
  { label: 'Option Two', value: 'option-two' },
  { label: 'Option Three', value: 'option-three' },
]

export const WithClickHandlers: Story = {
  parameters: { controls: { disable: true } },
  render: function WithClickHandlersStory() {
    const [lastSelectedLabel, setLastSelectedLabel] = useState<string | null>(null)
    return (
      <div>
        <Menu options={clickableMenuOptions.map(option => ({ ...option, onClick: () => setLastSelectedLabel(option.label) }))} />
        <div style={{ marginTop: '12px', fontSize: '14px', fontFamily: 'sans-serif' }}>
          {lastSelectedLabel ? `Selected: ${lastSelectedLabel}` : 'Nothing selected yet'}
        </div>
      </div>
    )
  },
}
