import type { FC, ReactNode } from 'react'
import type { InputSize, SelectOption } from '@/shared/utils/input-types'
import { BaseInputWrapper, getAriaDescribedBy } from '@/shared/features/base-input-wrapper/base-input-wrapper'
import { Icon } from '@/components/icon/icon'
import { MenuItem } from '@/components/menu/menu-item'
import { getListboxId, getOptionId, useDropdownListbox } from './use-dropdown-listbox'
import styles from './dropdown-field.module.scss'

export interface DropdownFieldProps {
  /** Id of the trigger button; links the label and derives option ids. */
  id: string
  /** Label text rendered above the trigger. */
  label?: string
  /** Hides the label visually but keeps it for screen readers. */
  hideLabel?: boolean
  /** Marks the field as required (ARIA). */
  required?: boolean
  /** Shows the required asterisk next to the label. */
  showRequiredIndicator?: boolean
  /** Helper text below the trigger. */
  description?: string
  /** Error text below the trigger; takes priority over `description`. */
  errorMessage?: string
  /** Visual size. */
  size: InputSize
  /** Disables the trigger. */
  disabled?: boolean
  /** Extra class names for the trigger. */
  className?: string
  /** Options shown in the list. */
  options: SelectOption[]
  /** Content of the trigger (selected label or placeholder). */
  triggerContent: ReactNode
  /** Styles the trigger text as a placeholder. */
  isShowingPlaceholder: boolean
  /** Whether an option is currently selected. */
  isOptionSelected: (optionValue: string) => boolean
  /** Called when an option is clicked or chosen with Enter/Space. */
  onChooseOption: (optionValue: string) => void
  /** Closes the list and returns focus to the trigger after a choice (single select). */
  closeOnChoose: boolean
  /** Allows more than one selected option (`aria-multiselectable`). */
  multiselectable?: boolean
}

/**
 * Trigger + listbox shared by `SelectInput` and `MultiSelectInput`. The parent owns the value;
 * this component owns open state, keyboard navigation and markup.
 *
 * @param props - {@link DropdownFieldProps}
 */
export const DropdownField: FC<DropdownFieldProps> = ({
  id,
  label,
  hideLabel,
  required = false,
  showRequiredIndicator = true,
  description,
  errorMessage,
  size,
  disabled = false,
  className,
  options,
  triggerContent,
  isShowingPlaceholder,
  isOptionSelected,
  onChooseOption,
  closeOnChoose,
  multiselectable = false,
}) => {
  const chooseOption = (optionValue: string) => {
    onChooseOption(optionValue)
    if (!closeOnChoose) return
    closeDropdown()
    triggerRef.current?.focus()
  }

  const {
    isOpen,
    highlightedOptionIndex,
    containerRef,
    triggerRef,
    triggerAriaProps,
    closeDropdown,
    toggleDropdown,
    handleTriggerKeyDown,
  } = useDropdownListbox({
    inputId: id,
    optionCount: options.length,
    getInitialHighlightedIndex: () => options.findIndex(option => isOptionSelected(option.value)),
    onChooseOption: optionIndex => chooseOption(options[optionIndex].value),
  })

  const triggerClassNames = [
    styles['trigger'],
    styles[size],
    errorMessage ? styles['error'] : '',
    isShowingPlaceholder ? styles['placeholder'] : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <div ref={containerRef}>
      <BaseInputWrapper
        inputId={id}
        label={label}
        hideLabel={hideLabel}
        required={required}
        showRequiredIndicator={showRequiredIndicator}
        description={description}
        errorMessage={errorMessage}
        size={size}
      >
        <div className={styles['trigger-wrapper']}>
          <button
            {...triggerAriaProps}
            ref={triggerRef}
            type="button"
            id={id}
            aria-required={required || undefined}
            aria-invalid={!!errorMessage || undefined}
            aria-describedby={getAriaDescribedBy(id, errorMessage, description)}
            className={triggerClassNames}
            onClick={toggleDropdown}
            onKeyDown={handleTriggerKeyDown}
            disabled={disabled}
          >
            <span className={styles['trigger-text']}>{triggerContent}</span>
            <span className={styles['chevron']}>
              <Icon name="ChevronDown" size={size === 'md' ? 20 : 16} color="currentColor" />
            </span>
          </button>
          {isOpen && (
            <ul
              id={getListboxId(id)}
              role="listbox"
              aria-label={label}
              aria-multiselectable={multiselectable || undefined}
              className={styles['listbox']}
            >
              {options.map((option, optionIndex) => (
                <li key={option.id} role="presentation">
                  <MenuItem
                    id={getOptionId(id, optionIndex)}
                    label={option.label}
                    value={option.value}
                    selected={isOptionSelected(option.value)}
                    highlighted={optionIndex === highlightedOptionIndex}
                    role="option"
                    onClick={() => chooseOption(option.value)}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </BaseInputWrapper>
    </div>
  )
}
