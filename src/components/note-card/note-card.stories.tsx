import type { Meta, StoryObj } from '@storybook/react-vite'
import { NoteCard } from './note-card'

const meta = {
  title: 'Data Display/Note Card',
  component: NoteCard,
  decorators: [Story => <div style={{ maxWidth: '268px', padding: '16px', backgroundColor: 'var(--semantic-page-bg)' }}><Story /></div>],
  args: {
    title: 'Note',
    children: 'Tax and tip are split evenly between everyone on the bill.',
  },
  argTypes: {
    children: { control: 'text' },
  },
} satisfies Meta<typeof NoteCard>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const LongContent: Story = {
  args: {
    title: 'How splitting works',
    children: 'Each person pays for the items they were added to. Shared items are divided equally between the people added to them, and any remainder of a cent goes to the first person.',
  },
}
