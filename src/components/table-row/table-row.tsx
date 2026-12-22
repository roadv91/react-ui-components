import type { FC } from 'react'
import { IconButton } from '@/components/icon-button/icon-button'
import styles from './styles/table-row.module.scss'

interface TableRowBaseProps {
  /**
   * Main text of the row (person or item name). Rendered as the row header.
   * Truncated with an ellipsis when it doesn't fit.
   */
  label: string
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

interface DeletableRowProps {
  /**
   * When provided, a red trash button is shown and this is called when it is pressed.
   */
  onDelete?: () => void
  /**
   * Accessible name for the trash button.
   * @default `Delete ${label}`
   */
  deleteLabel?: string
}

/** A numbered person in the people list. */
interface PeopleRowProps extends TableRowBaseProps, DeletableRowProps {
  type: 'people'
  /**
   * Position shown before the label, e.g. `1` renders "1."
   */
  index: number
}

/** An item and its cost. */
interface ItemsCostRowProps extends TableRowBaseProps, DeletableRowProps {
  type: 'items-cost'
  /**
   * Already-formatted amount, e.g. "$12.25".
   */
  amount: string
}

/** A person and the share they owe, as shown on the results screen. Never deletable. */
interface PersonShareRowProps extends TableRowBaseProps {
  type: 'person-share'
  /**
   * Already-formatted amount, e.g. "$12.25".
   */
  amount: string
}

export type TableRowProps = PeopleRowProps | ItemsCostRowProps | PersonShareRowProps

/**
 * One row of a table (`<tr>`). Place it inside `<table><tbody>`. The label cell is a
 * `<th scope="row">` so screen readers announce it with the other cells in the row.
 *
 * - `people`: "1. Name" + optional delete
 * - `items-cost`: name, amount + optional delete
 * - `person-share`: name, amount (more padding, no delete)
 *
 * @param props - {@link TableRowProps}
 */
export const TableRow: FC<TableRowProps> = (props) => {
  const { type, label, showBottomBorder = true, className } = props
  const classNames = [styles['table-row'], styles[type], showBottomBorder ? styles['with-border'] : '', className].filter(Boolean).join(' ')
  return (
    <tr className={classNames}>
      {props.type === 'people' && <td className={styles['index']}>{props.index}.</td>}
      <th scope="row" className={styles['label']}>{label}</th>
      {props.type !== 'people' && <td className={styles['amount']}>{props.amount}</td>}
      {props.type !== 'person-share' && props.onDelete && (
        <td className={styles['action']}>
          <IconButton
            icon="Trash"
            variant="destructive"
            size="sm"
            label={props.deleteLabel ?? `Delete ${label}`}
            onClick={props.onDelete}
            className={styles['delete-button']}
          />
        </td>
      )}
    </tr>
  )
}
