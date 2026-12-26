import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { TableRow } from './table-row'

/** Bordered table wrapper matching the People / Results screens in Figma. */
const ExampleTable = ({ caption, children }: { caption: string, children: ReactNode }) => (
  <table style={exampleTableStyle}>
    <caption style={captionStyle}>{caption}</caption>
    <tbody>{children}</tbody>
  </table>
)

const exampleTableStyle: CSSProperties = {
  width: '100%',
  maxWidth: '320px',
  borderCollapse: 'collapse',
  outline: '1px solid var(--semantic-line-secondary)',
  borderRadius: '4px',
}
const captionStyle: CSSProperties = {
  paddingBottom: '8px',
  fontFamily: 'Open Sans, sans-serif',
  fontWeight: 600,
  textAlign: 'left',
}

// Typed (not `satisfies`) because TableRowProps is a union — this keeps per-story args optional
const meta: Meta<typeof TableRow> = {
  title: 'Data Display/Table Row',
  component: TableRow,
  args: {
    type: 'items-cost',
    label: 'Line item',
    amount: '$12.25',
    showBottomBorder: true,
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['people', 'items-cost', 'person-share'] },
    onDelete: { action: 'deleted' },
  },
}

export default meta
type Story = StoryObj<typeof TableRow>

// A row must live inside <table><tbody>
const singleRowDecorator: Decorator = Story => <table style={exampleTableStyle}><tbody><Story /></tbody></table>

export const ItemsCost: Story = {
  decorators: [singleRowDecorator],
}

export const People: Story = {
  decorators: [singleRowDecorator],
  args: { type: 'people', label: 'Line item', index: 10 },
}

export const PersonShare: Story = {
  decorators: [singleRowDecorator],
  args: { type: 'person-share', label: 'Line item', amount: '$12.25' },
  argTypes: { onDelete: { control: false } },
}

/** People list with working delete buttons and a long name that truncates. */
export const PeopleList: Story = {
  parameters: { controls: { disable: true } },
  render: function PeopleListStory() {
    const [people, setPeople] = useState(['Josh', 'Nathaniel', 'Michael this is a super long name'])
    return (
      <ExampleTable caption={`People (${people.length})`}>
        {people.map((person, position) => (
          <TableRow
            key={person}
            type="people"
            index={position + 1}
            label={person}
            showBottomBorder={position < people.length - 1}
            onDelete={() => setPeople(current => current.filter(existingPerson => existingPerson !== person))}
          />
        ))}
      </ExampleTable>
    )
  },
}

const finalShares = [
  { name: 'Gemmalee', share: '$12.25' },
  { name: 'Connie', share: '$17.39' },
  { name: 'Nandini', share: '$25.48' },
]

/** Results screen: each person's share. */
export const Results: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleTable caption="Final results">
      {finalShares.map(({ name, share }, position) => (
        <TableRow key={name} type="person-share" label={name} amount={share} showBottomBorder={position < finalShares.length - 1} />
      ))}
    </ExampleTable>
  ),
}
