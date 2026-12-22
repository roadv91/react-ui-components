import type { Meta, StoryObj } from '@storybook/react-vite'
import { Icon, type IconName } from './icon'
import { iconComponentsMap } from './features/icon-components-map'

const allIconNames = Object.keys(iconComponentsMap) as IconName[]

const meta = {
  title: 'Foundations/Icon',
  component: Icon,
  args: {
    name: 'Info',
    size: 24,
    color: 'black',
    decorative: true,
  },
  argTypes: {
    name: { control: 'select', options: allIconNames },
    size: { control: 'number' },
    color: { control: 'color' },
  },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllIcons: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <ul style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
      gap: '16px',
      listStyle: 'none',
      margin: 0,
      padding: 0,
      fontFamily: 'Open Sans, sans-serif',
    }}>
      {allIconNames.map(name => (
        <li
          key={name}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            padding: '20px 12px',
            borderRadius: '8px',
            border: '1px solid #e4e2dd',
            backgroundColor: '#f7f6f2',
          }}
        >
          <Icon name={name} size={24} />
          <span style={{ fontSize: '14px', color: '#262626' }}>{name}</span>
        </li>
      ))}
    </ul>
  ),
}
