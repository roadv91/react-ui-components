import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { Title } from './title'
import { getViewportStorySettings, type TestViewport } from '@/shared/stories/viewport-story-settings'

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

export const Default: Story = {}
export const BothCenter: Story = { args: { align: 'center' } }
export const BothLeft: Story = { args: { align: 'left' } }
export const TitleCenterDescriptionLeft: Story = { args: { align: 'center', descriptionAlign: 'left' } }
export const TitleLeftDescriptionCenter: Story = { args: { align: 'left', descriptionAlign: 'center' } }

interface ExpectedTitleStyles {
  titleFontSize: string
  descriptionFontSize: string
  gap: string
}

/** Builds a story that renders the title at a fixed viewport and checks its text sizes and spacing. */
const createViewportStory = (viewport: TestViewport, expectedStyles: ExpectedTitleStyles): Story => ({
  ...getViewportStorySettings(viewport),
  play: async ({ args, canvas }) => {
    const heading = canvas.getByRole('heading', { name: args.title })
    await expect(heading).toHaveStyle({ fontSize: expectedStyles.titleFontSize })
    await expect(canvas.getByRole('paragraph')).toHaveStyle({ fontSize: expectedStyles.descriptionFontSize })
    await expect(heading.parentElement).toHaveStyle({ rowGap: expectedStyles.gap })
  },
})

export const Mobile: Story = createViewportStory('mobile1', {
  titleFontSize: '32px',
  descriptionFontSize: '20px',
  gap: '12px',
})

export const Desktop: Story = createViewportStory('desktop', {
  titleFontSize: '48px',
  descriptionFontSize: '24px',
  gap: '16px',
})
