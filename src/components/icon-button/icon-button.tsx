import type { ButtonHTMLAttributes, FC } from 'react'
import { Icon, type IconName } from '@/components/icon/icon'
import styles from './styles/icon-button.module.scss'

export type IconButtonSize = 'lg' | 'sm'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  /**
   * Icon rendered inside the button.
   */
  icon: IconName
  /**
   * Accessible name announced by screen readers (rendered as `aria-label`).
   * Required because the button has no visible text.
   */
  label: string
  /**
   * `lg` — 48px hit area with a 40px icon. `sm` — 28px hit area with a 24px icon.
   * @default 'sm'
   */
  size?: IconButtonSize
  /**
   * `default` — black, turning purple on hover/press. `destructive` — red shades, for delete actions.
   * @default 'default'
   */
  variant?: 'default' | 'destructive'
}

const iconPixelSizeBySize: Record<IconButtonSize, number> = {
  lg: 40,
  sm: 24,
}

/**
 * A button that shows only an icon. Colors change on hover and press through `currentColor`.
 *
 * @param props - {@link IconButtonProps}
 */
export const IconButton: FC<IconButtonProps> = ({
  icon,
  label,
  size = 'sm',
  variant = 'default',
  type = 'button',
  className,
  ...rest
}) => {
  const classNames = [styles['icon-button'], styles[size], styles[variant], className].filter(Boolean).join(' ')

  return (
    <button {...rest} type={type} aria-label={label} className={classNames}>
      <Icon name={icon} size={iconPixelSizeBySize[size]} color="currentColor" />
    </button>
  )
}
