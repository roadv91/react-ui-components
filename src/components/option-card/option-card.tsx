import type { FC, InputHTMLAttributes } from 'react'
import { Icon, type IconName } from '@/components/icon/icon'
import styles from './styles/option-card.module.scss'

export interface OptionCardProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'title' | 'size'> {
  /**
   * Radio group name. Give every card in the same group the same `name` so only one can be
   * selected and arrow keys move between them.
   */
  name: string
  /**
   * Value submitted when this card is selected.
   */
  value: string
  /**
   * Heading text of the card. Used as the radio button's accessible name.
   */
  title: string
  /**
   * Supporting text below the title. Announced as the radio button's description.
   */
  description?: string
  /**
   * Icon shown above the title. Its color follows the card's state.
   */
  icon?: IconName
}

/**
 * A large selectable card that behaves like a radio button. Put the cards for one question
 * inside a `<fieldset>` with a `<legend>` so the question is announced with the options.
 * Supports controlled (`checked` + `onChange`) and uncontrolled (`defaultChecked`) use.
 *
 * @param props - {@link OptionCardProps}
 */
export const OptionCard: FC<OptionCardProps> = ({
  id,
  title,
  description,
  icon,
  className,
  ...radioInputProps
}) => {
  const radioId = id ?? `${radioInputProps.name}-${radioInputProps.value}`
  const descriptionId = `${radioId}-description`

  return (
    <label htmlFor={radioId} className={[styles['option-card'], className].filter(Boolean).join(' ')}>
      <input
        {...radioInputProps}
        id={radioId}
        type="radio"
        className={styles['radio']}
        aria-describedby={description ? descriptionId : undefined}
      />
      <span className={styles['content']}>
        {icon && (
          <span className={styles['icon']}>
            <Icon name={icon} size={40} color="currentColor" />
          </span>
        )}
        <span className={styles['title']}>{title}</span>
        {description && <span id={descriptionId} className={styles['description']}>{description}</span>}
      </span>
    </label>
  )
}
