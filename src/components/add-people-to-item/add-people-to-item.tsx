import { useMemo, type FC } from 'react'
import type { SelectOption } from '@/shared/utils/input-types'
import { MultiSelectInput } from '@/components/multi-select-input/multi-select-input'
import { Pill } from '@/components/pill/pill'
import { useInputState } from '@/shared/hooks/use-input-state'
import styles from './styles/add-people-to-item.module.scss'

const noSelectedPeople: string[] = []

export interface AddPeopleToItemProps {
  /**
   * Id of the people dropdown. Must be unique on the page.
   */
  id: string
  /**
   * Name of the item, e.g. "Chicken Sandwich". Wraps to two lines, then truncates.
   */
  itemName: string
  /**
   * Already-formatted price, e.g. "$13.00".
   */
  itemPrice: string
  /**
   * Everyone who can be assigned to the item.
   */
  people: SelectOption[]
  /**
   * Values of the people assigned to the item. If provided, the consumer manages state and
   * must also pass `onSelectedPeopleChange`.
   */
  selectedPeople?: string[]
  /**
   * Initially assigned people for uncontrolled mode. Ignored when `selectedPeople` is provided.
   * @default []
   */
  initialSelectedPeople?: string[]
  /**
   * Called with the new list of assigned people values.
   */
  onSelectedPeopleChange?: (selectedPeople: string[]) => void
  /**
   * Placeholder shown in the dropdown.
   * @default 'Select people'
   */
  placeholder?: string
  /**
   * Error shown under the dropdown, e.g. when no one is assigned on submit.
   */
  errorMessage?: string
  /**
   * Shows a divider line under the row.
   * @default true
   */
  showBottomBorder?: boolean
  /**
   * Optional additional class names.
   */
  className?: string
}

/**
 * One item on the "Assign item(s) to people" step: item name and price, a people dropdown,
 * and a dismissible pill for each assigned person.
 *
 * @param props - {@link AddPeopleToItemProps}
 */
export const AddPeopleToItem: FC<AddPeopleToItemProps> = ({
  id,
  itemName,
  itemPrice,
  people,
  selectedPeople,
  initialSelectedPeople = noSelectedPeople,
  onSelectedPeopleChange,
  placeholder = 'Select people',
  errorMessage,
  showBottomBorder = true,
  className,
}) => {
  const { currentValue: assignedPeople, handleChange: setAssignedPeople } = useInputState(selectedPeople, initialSelectedPeople, onSelectedPeopleChange)
  const personLabelByValue = useMemo(() => new Map(people.map(person => [person.value, person.label])), [people])

  const classNames = [styles['add-people-to-item'], showBottomBorder ? styles['with-border'] : '', className].filter(Boolean).join(' ')

  return (
    <div className={classNames}>
      <div className={styles['row']}>
        <div className={styles['item-details']}>
          <span className={styles['item-name']}>{itemName}</span>
          <span className={styles['item-price']}>{itemPrice}</span>
        </div>
        <div className={styles['people-select']}>
          <MultiSelectInput
            id={id}
            size="sm"
            label={`People for ${itemName}`}
            hideLabel
            placeholder={placeholder}
            options={people}
            value={assignedPeople}
            onChange={setAssignedPeople}
            errorMessage={errorMessage}
          />
        </div>
      </div>
      {assignedPeople.length > 0 && (
        <ul className={styles['pills']} aria-label={`People assigned to ${itemName}`}>
          {assignedPeople.map(personValue => {
            const personLabel = personLabelByValue.get(personValue) ?? personValue
            return (
              <li key={personValue}>
                <Pill
                  label={personLabel}
                  dismissLabel={`Remove ${personLabel} from ${itemName}`}
                  onDismiss={() => setAssignedPeople(assignedPeople.filter(assignedPerson => assignedPerson !== personValue))}
                />
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
