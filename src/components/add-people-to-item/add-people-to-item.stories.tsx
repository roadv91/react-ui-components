import type { Meta, StoryObj } from '@storybook/react-vite'
import { AddPeopleToItem } from './add-people-to-item'
import type { SelectOption } from '@/shared/utils/input-types'

const people: SelectOption[] = ['Joshua', 'Nathaniel', 'Michael', 'Gemmalee', 'Connie'].map(name => ({
  id: name.toLowerCase(),
  label: name,
  value: name.toLowerCase(),
}))

const meta = {
  title: 'Bill Splitting/Add People To Item',
  component: AddPeopleToItem,
  decorators: [Story => <div style={{ maxWidth: '320px', minHeight: '280px', backgroundColor: 'var(--semantic-bg-white)' }}><Story /></div>],
  args: {
    id: 'add-people-playground',
    itemName: 'Item',
    itemPrice: '$23.60',
    people,
    placeholder: 'Select people',
    errorMessage: '',
    showBottomBorder: true,
  },
  argTypes: {
    people: { control: false },
    onSelectedPeopleChange: { action: 'selected people changed' },
  },
} satisfies Meta<typeof AddPeopleToItem>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithAssignedPeople: Story = {
  args: { id: 'add-people-assigned', itemName: 'Chicken Sandwich', itemPrice: '$13.00', initialSelectedPeople: ['joshua', 'connie'] },
}

export const LongItemName: Story = {
  args: { id: 'add-people-long', itemName: 'Aloo Tikki Masala Chaat with Chutney and Extra Yogurt', itemPrice: '$8.00' },
}

/** Several rows, as on the "Assign item(s) to people" step. */
export const ItemList: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ border: '1px solid var(--semantic-line-secondary)', borderRadius: '4px' }}>
      <AddPeopleToItem id="item-sandwich" itemName="Chicken Sandwich" itemPrice="$13.00" people={people} initialSelectedPeople={['joshua']} />
      <AddPeopleToItem id="item-steak" itemName="The Supreme Steak" itemPrice="$30.00" people={people} />
      <AddPeopleToItem id="item-chaat" itemName="Aloo Tikki Masala Chaat with Chutney" itemPrice="$8.00" people={people} showBottomBorder={false} />
    </div>
  ),
}
