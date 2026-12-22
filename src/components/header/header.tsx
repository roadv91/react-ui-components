import type { FC } from 'react'
import { Icon, type IconName } from '@/components/icon/icon'
import styles from './styles/header.module.scss'

export interface HeaderProps {
  /**
   * Shows the back (left arrow) button on the left side.
   * @default true
   */
  showBack?: boolean
  /**
   * Shows the home button on the right side.
   * @default true
   */
  showHome?: boolean
  /**
   * Called when the back button is pressed.
   */
  onBack?: () => void
  /**
   * Called when the home button is pressed.
   */
  onHome?: () => void
  /**
   * Accessible name for the back button.
   * @default 'Go back'
   */
  backLabel?: string
  /**
   * Accessible name for the home button.
   * @default 'Go to home page'
   */
  homeLabel?: string
  /**
   * Optional additional class names.
   */
  className?: string
}

interface HeaderButtonProps {
  icon: IconName
  label: string
  onClick?: () => void
  className?: string
}

/** One icon button in the header. Icons are 28px to match the Figma design. */
const HeaderButton: FC<HeaderButtonProps> = ({ icon, label, onClick, className }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={[styles['header-button'], className].filter(Boolean).join(' ')}
  >
    <Icon name={icon} size={28} color="currentColor" />
  </button>
)

/**
 * Top bar with optional back and home buttons. The home button always stays on the right,
 * even when the back button is hidden.
 *
 * @param props - {@link HeaderProps}
 */
export const Header: FC<HeaderProps> = ({
  showBack = true,
  showHome = true,
  onBack,
  onHome,
  backLabel = 'Go back',
  homeLabel = 'Go to home page',
  className,
}) => (
  <header className={[styles['header'], className].filter(Boolean).join(' ')}>
    {showBack && <HeaderButton icon="ArrowLeft" label={backLabel} onClick={onBack} />}
    {showHome && <HeaderButton icon="House" label={homeLabel} onClick={onHome} className={styles['home']} />}
  </header>
)
