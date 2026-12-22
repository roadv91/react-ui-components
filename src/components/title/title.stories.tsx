import type { Meta, StoryObj } from '@storybook/react-vite'
import { Title } from './title'

const meta = {
  title: 'Typography/Title',
  component: Title,
  args: {
    title: 'Page Title',
    description: 'This is a supporting description for the title.',
    level: 'h1',
    align: 'center',
  },
  argTypes: {
    level: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      description: 'This prop will not change the size of the title. It is meant for semantic purposes.',
    },
    align: { control: 'inline-radio', options: ['left', 'center'] },
    descriptionAlign: { control: 'inline-radio', options: ['left', 'center'] },
  },
} satisfies Meta<typeof Title>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}
export const BothCenter: Story = { args: { align: 'center' } }
export const BothLeft: Story = { args: { align: 'left' } }
export const TitleCenterDescriptionLeft: Story = { args: { align: 'center', descriptionAlign: 'left' } }
export const TitleLeftDescriptionCenter: Story = { args: { align: 'left', descriptionAlign: 'center' } }
