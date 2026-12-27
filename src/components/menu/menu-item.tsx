import type { FC } from "react"

import styles from './styles/menu-item-styles.module.scss'

/**
 * Used to type the props for the `MenuItem` component
 */
export interface MenuItemProps {
  /**
   * Label of the item - what's displayed
   */
  label: string
  /**
   * Value of the item. If used in a form, this is what will be submitted
   */
  value: string
  /**
   * Marks the item as selected, applying active styles
   */
  selected: boolean
  /**
   * Optional click handler which runs when item is selected
   */
  onClick?: () => void
  /**
   * HTML id attribute — required when used inside a listbox so the parent can set aria-activedescendant
   */
  id?: string
  /**
   * ARIA role. Use 'option' when rendering inside a listbox (e.g. SelectInput).
   * @default 'menuitem'
   */
  role?: 'menuitem' | 'option'
  /**
   * Visually highlights this item as the keyboard-navigation cursor — same appearance as hover,
   * but driven by arrow-key state rather than mouse position. DOM focus stays on the trigger;
   * this is purely a visual cue for sighted keyboard users.
   * @default false
   */
  highlighted?: boolean
}

/**
 * Represents a single item in a `Menu`
 * @param props - {@link MenuItemProps}
 */
export const MenuItem: FC<MenuItemProps> = ({ label, selected, onClick, id, role = 'menuitem', highlighted = false }) => {
  const classNames = [ styles['menu-item'], selected ? styles['selected'] : '', highlighted ? styles['highlighted'] : ''].filter(Boolean).join(' ')

  return (
    <button
      type="button"
      id={id}
      className={classNames}
      onClick={onClick}
      role={role}
      aria-current={role === 'menuitem' && selected ? true : undefined}
      aria-selected={role === 'option' ? selected : undefined}
    >
      <span className={styles['label']}>{label}</span>
    </button>
  )
}
