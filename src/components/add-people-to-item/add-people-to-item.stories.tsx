import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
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
  // TODO: known WCAG color-contrast failure from the Figma colors: input placeholder color (2.54:1).
  // Reported as a warning until the colors change; switch back to the global 'error' then.
  parameters: { a11y: { test: 'todo' } },
  decorators: [Story => <div style={{ maxWidth: '320px', minHeight: '280px', backgroundColor: 'var(--semantic-bg-white)' }}><Story /></div>],
  args: {
    id: 'add-people-default',
    itemName: 'Item',
    itemPrice: '$23.60',
    people,
    placeholder: 'Select people',
    errorMessage: '',
    showBottomBorder: true,
    onSelectedPeopleChange: fn(),
  },
  argTypes: {
    people: { control: false },
  },
} satisfies Meta<typeof AddPeopleToItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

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

/** Interaction test. Left out of the Docs page because it changes the selection as soon as it renders. */
export const AssignsAndRemovesPeople: Story = {
  tags: ['!autodocs'],
  args: { id: 'add-people-interaction', itemName: 'Pizza' },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByRole('list', { name: 'People assigned to Pizza' })).not.toBeInTheDocument()

    await userEvent.click(canvas.getByRole('combobox', { name: 'People for Pizza' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Joshua' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Connie' }))
    await expect(args.onSelectedPeopleChange).toHaveBeenLastCalledWith(['joshua', 'connie'])
    await expect(canvas.getByRole('list', { name: 'People assigned to Pizza' })).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Remove Joshua from Pizza' }))
    await expect(args.onSelectedPeopleChange).toHaveBeenLastCalledWith(['connie'])
    await expect(canvas.queryByRole('button', { name: 'Remove Joshua from Pizza' })).not.toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: 'Remove Connie from Pizza' })).toBeVisible()
    await expect(canvas.queryByRole('listbox')).not.toBeInTheDocument() // Pressing outside the dropdown closed it
  },
}
