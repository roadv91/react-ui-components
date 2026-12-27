import type { FC } from 'react'
import { useState, useRef, useEffect } from 'react'
import type { FormFieldBaseProps, SelectOption } from '@/shared/utils/input-types'
import { BaseInputWrapper, getAriaDescribedBy } from '@/shared/features/base-input-wrapper/base-input-wrapper'
import { useInputState } from '@/shared/hooks/use-input-state'
import { Icon } from '@/components/icon/icon'
import { MenuItem } from '@/components/menu/menu-item'
import styles from './styles/select-input.module.scss'

export interface SelectInputProps extends FormFieldBaseProps {
  /** The list of options to display in the dropdown. */
  options: SelectOption[]
  /** Placeholder text shown when no option is selected. */
  placeholder?: string
}

/** DOM id of an option — referenced by the trigger's `aria-activedescendant`. */
const getOptionId = (inputId: string, index: number) => `${inputId}-option-${index}`

/**
 * Custom single-select dropdown. Uses the ARIA combobox + listbox pattern instead of a native
 * `<select>` so options can be styled to match `MenuItem`.
 *
 * @param props - {@link SelectInputProps}
 */
export const SelectInput: FC<SelectInputProps> = ({
  id,
  value,
  initialValue = '',
  onChange,
  className,
  disabled = false,
  label,
  required = false,
  showRequiredIndicator = true,
  description,
  errorMessage,
  size = 'md',
  options,
  placeholder,
}) => {
  const { currentValue, handleChange } = useInputState(value, initialValue, onChange)
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const listboxId = `${id}-listbox`

  const selectedOption = options.find(o => o.value === currentValue)

  // Close when clicking outside the component
  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
        setHighlightedIndex(-1)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  // Side effect: scrolls the listbox so the keyboard-highlighted option stays visible
  useEffect(() => {
    if (!isOpen || highlightedIndex < 0) return
    document.getElementById(getOptionId(id, highlightedIndex))?.scrollIntoView({ block: 'nearest' })
  }, [isOpen, highlightedIndex, id])

  const openDropdown = () => {
    const selectedIndex = options.findIndex(o => o.value === currentValue)
    setHighlightedIndex(selectedIndex >= 0 ? selectedIndex : 0)
    setIsOpen(true)
  }

  const closeDropdown = () => {
    setIsOpen(false)
    setHighlightedIndex(-1)
  }

  const handleSelect = (optionValue: string) => {
    handleChange(optionValue)
    closeDropdown()
    triggerRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        openDropdown()
      }
      return
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setHighlightedIndex(prev => Math.min(prev + 1, options.length - 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        setHighlightedIndex(prev => Math.max(prev - 1, 0))
        break
      case 'Home':
        e.preventDefault()
        setHighlightedIndex(0)
        break
      case 'End':
        e.preventDefault()
        setHighlightedIndex(options.length - 1)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (highlightedIndex >= 0) handleSelect(options[highlightedIndex].value)
        break
      case 'Escape':
      case 'Tab':
        closeDropdown()
        break
    }
  }

  const triggerClassNames = [
    styles['trigger'],
    styles[size],
    errorMessage ? styles['error'] : '',
    !selectedOption ? styles['placeholder'] : '',
    className ?? '',
  ].filter(Boolean).join(' ')

  return (
    <div ref={containerRef}>
      <BaseInputWrapper
        inputId={id}
        label={label}
        required={required}
        showRequiredIndicator={showRequiredIndicator}
        description={description}
        errorMessage={errorMessage}
        size={size}
      >
        <div className={styles['trigger-wrapper']}>
          <button
            ref={triggerRef}
            type="button"
            id={id}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-controls={listboxId}
            aria-activedescendant={isOpen && highlightedIndex >= 0 ? getOptionId(id, highlightedIndex) : undefined}
            aria-required={required || undefined}
            aria-invalid={!!errorMessage || undefined}
            aria-describedby={getAriaDescribedBy(id, errorMessage, description)}
            className={triggerClassNames}
            onClick={() => isOpen ? closeDropdown() : openDropdown()}
            onKeyDown={handleKeyDown}
            disabled={disabled}
          >
            <span className={styles['trigger-text']}>
              {selectedOption?.label ?? placeholder}
            </span>
            <span className={styles['chevron']}>
              <Icon
                name="ChevronDown"
                size={size === 'md' ? 20 : 16}
                color="currentColor"
              />
            </span>
          </button>
          {isOpen && (
            <ul
              id={listboxId}
              role="listbox"
              aria-label={label}
              className={styles['listbox']}
            >
              {options.map((option, index) => (
                <li key={option.id} role="presentation">
                  <MenuItem
                    id={getOptionId(id, index)}
                    label={option.label}
                    value={option.value}
                    selected={currentValue === option.value}
                    highlighted={index === highlightedIndex}
                    role="option"
                    onClick={() => handleSelect(option.value)}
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
