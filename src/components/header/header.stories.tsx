import type { Meta, StoryObj } from '@storybook/react-vite'
import { Header } from './header'

const meta = {
  title: 'Layout/Header',
  component: Header,
  decorators: [Story => <div style={{ maxWidth: '370px' }}><Story /></div>],
  args: {
    showBack: true,
    showHome: true,
  },
  argTypes: {
    onBack: { action: 'back' },
    onHome: { action: 'home' },
  },
} satisfies Meta<typeof Header>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const HomeOnly: Story = {
  args: { showBack: false },
}

export const BackOnly: Story = {
  args: { showHome: false },
}

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <Header />
      <Header showBack={false} />
      <Header showHome={false} />
    </div>
  ),
}
