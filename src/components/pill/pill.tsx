import { useEffect, useRef, useState, type FC, type MouseEvent } from 'react'
import { Icon } from '@/components/icon/icon'
import { useIsTruncated } from './use-is-truncated'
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
 * A label that doesn't fit is truncated, and a tooltip shows it in full on hover, keyboard focus,
 * or tap. Escape closes the tooltip.
 *
 * @param props - {@link PillProps}
 */
export const Pill: FC<PillProps> = ({ label, onDismiss, dismissLabel, className }) => {
  const labelRef = useRef<HTMLSpanElement>(null)
  const isTruncated = useIsTruncated(labelRef, label)
  const [isActive, setIsActive] = useState(false)
  const isTooltipVisible = isTruncated && isActive

  // Listens on the document because a hovered pill doesn't have keyboard focus
  useEffect(() => {
    if (!isTooltipVisible) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsActive(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isTooltipVisible])

  const handleMouseLeave = (event: MouseEvent<HTMLSpanElement>) => {
    const hasFocus = event.currentTarget.contains(document.activeElement)
    if (!hasFocus) setIsActive(false)
  }

  // A truncated label is focusable so that tapping it opens the tooltip. It is only a tab stop
  // when there is no dismiss button, which otherwise opens the tooltip for keyboard users.
  const truncatedLabelTabIndex = onDismiss ? -1 : 0

  return (
    <span
      className={[styles['pill'], className].filter(Boolean).join(' ')}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={handleMouseLeave}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
    >
      <span ref={labelRef} className={styles['label']} tabIndex={isTruncated ? truncatedLabelTabIndex : undefined}>
        {label}
      </span>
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
      {/* Hidden from screen readers, which already read the full label */}
      {isTooltipVisible && (
        <span className={styles['tooltip']} aria-hidden="true">
          {label}
        </span>
      )}
    </span>
  )
}
