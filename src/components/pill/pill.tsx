import type { FC } from 'react'
import { Icon } from '@/components/icon/icon'
import styles from './styles/pill.module.scss'

export interface PillProps {
  /**
   * Text shown inside the pill.
   */
  label: string
  /**
   * When provided, a dismiss (×) button is shown and this is called when it is pressed.
   * The pill does not remove itself — the parent decides what to do.
   */
  onDismiss?: () => void
  /**
   * Accessible name for the dismiss button.
   * @default `Remove ${label}`
   */
  dismissLabel?: string
  /**
   * Optional additional class names.
   */
  className?: string
}

/**
 * Small rounded tag, optionally dismissible. Used to show selected values, such as people
 * added to an item.
 *
 * @param props - {@link PillProps}
 */
export const Pill: FC<PillProps> = ({ label, onDismiss, dismissLabel, className }) => (
  <span className={[styles['pill'], className].filter(Boolean).join(' ')}>
    <span className={styles['label']}>{label}</span>
    {onDismiss && (
      <button
        type="button"
        className={styles['dismiss']}
        onClick={onDismiss}
        aria-label={dismissLabel ?? `Remove ${label}`}
      >
        <Icon name="Dismiss" size={12} color="currentColor" />
      </button>
    )}
  </span>
)
