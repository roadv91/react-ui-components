import type { Meta, StoryObj } from '@storybook/react-vite'
import { Alert, type AlertProps } from './alert'

/** Story controls flatten the `link` object into two text fields. */
type AlertStoryArgs = Omit<AlertProps, 'link'> & {
  linkText?: string
  linkHref?: string
}

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  args: {
    type: 'info',
    title: 'Title',
    description: 'The description text goes here',
    showDismiss: false,
    linkText: 'Link',
    linkHref: '#',
  },
  argTypes: {
    type: { control: 'select', options: ['info', 'warning', 'error', 'success'] },
    linkText: { control: 'text' },
    linkHref: { control: 'text' },
  },
  render: ({ linkText, linkHref, ...alertProps }) => (
    <div style={{ width: '400px' }}>
      <Alert {...alertProps} link={linkText && linkHref ? { children: linkText, href: linkHref } : undefined} />
    </div>
  ),
} satisfies Meta<AlertStoryArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

const alertTypes = ['info', 'warning', 'error', 'success'] as const
const exampleLink = { children: 'Link', href: '#' }

export const AllVariations: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', padding: '16px' }}>
      {alertTypes.map(type => <Alert key={`link-dismiss-${type}`} type={type} title="Title" description="Description" link={exampleLink} showDismiss />)}
      {alertTypes.map(type => <Alert key={`link-${type}`} type={type} title="Title" description="Description" link={exampleLink} />)}
      {alertTypes.map(type => <Alert key={`dismiss-${type}`} type={type} title="Title" description="Description" showDismiss />)}
      {alertTypes.map(type => <Alert key={`plain-${type}`} type={type} title="Title" description="Description" />)}
    </div>
  ),
}
