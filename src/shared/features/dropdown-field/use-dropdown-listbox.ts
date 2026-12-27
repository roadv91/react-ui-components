import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

/** DOM id of an option — referenced by the trigger's `aria-activedescendant`. */
export const getOptionId = (inputId: string, optionIndex: number) => `${inputId}-option-${optionIndex}`

/** DOM id of the listbox — referenced by the trigger's `aria-controls`. */
export const getListboxId = (inputId: string) => `${inputId}-listbox`

interface UseDropdownListboxOptions {
  /** Id of the trigger element; option and listbox ids are derived from it. */
  inputId: string
  /** Number of options in the list. */
  optionCount: number
  /** Index to highlight when the list opens (e.g. the selected option). Return -1 to highlight the first option. */
  getInitialHighlightedIndex: () => number
  /** Called when the user chooses the highlighted option with Enter or Space. */
  onChooseOption: (optionIndex: number) => void
}

/**
 * Shared open/close, keyboard and highlight logic for the ARIA combobox + listbox pattern
 * (`SelectInput`, `MultiSelectInput`). Focus always stays on the trigger; the highlighted
 * option is exposed through `aria-activedescendant`.
 *
 * Keyboard: ↑/↓ open the list or move the highlight, Home/End jump to the first/last option,
 * Enter/Space open the list or choose the highlighted option, Escape/Tab close it.
 *
 * Side effects: listens for `mousedown` on the document while open (closes on outside click)
 * and scrolls the highlighted option into view.
 */
export const useDropdownListbox = ({ inputId, optionCount, getInitialHighlightedIndex, onChooseOption }: UseDropdownListboxOptions) => {
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedOptionIndex, setHighlightedOptionIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const openDropdown = () => {
    setHighlightedOptionIndex(Math.max(getInitialHighlightedIndex(), 0))
    setIsOpen(true)
  }

  const closeDropdown = () => {
    setIsOpen(false)
    setHighlightedOptionIndex(-1)
  }

  const toggleDropdown = () => (isOpen ? closeDropdown() : openDropdown())

  // Close when the user presses the mouse anywhere outside the component
  useEffect(() => {
    if (!isOpen) return
    const handleDocumentMouseDown = (event: MouseEvent) => {
      if (containerRef.current?.contains(event.target as Node)) return
      setIsOpen(false)
      setHighlightedOptionIndex(-1)
    }
    document.addEventListener('mousedown', handleDocumentMouseDown)
    return () => document.removeEventListener('mousedown', handleDocumentMouseDown)
  }, [isOpen])

  // Keep the keyboard-highlighted option visible in a scrolling list
  useEffect(() => {
    if (!isOpen || highlightedOptionIndex < 0) return
    document.getElementById(getOptionId(inputId, highlightedOptionIndex))?.scrollIntoView({ block: 'nearest' })
  }, [isOpen, highlightedOptionIndex, inputId])

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!isOpen) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault()
        openDropdown()
      }
      return
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setHighlightedOptionIndex(previousIndex => Math.min(previousIndex + 1, optionCount - 1))
        break
      case 'ArrowUp':
        event.preventDefault()
        setHighlightedOptionIndex(previousIndex => Math.max(previousIndex - 1, 0))
        break
      case 'Home':
        event.preventDefault()
        setHighlightedOptionIndex(0)
        break
      case 'End':
        event.preventDefault()
        setHighlightedOptionIndex(optionCount - 1)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (highlightedOptionIndex >= 0) onChooseOption(highlightedOptionIndex)
        break
      case 'Escape':
      case 'Tab':
        closeDropdown()
        break
    }
  }

  /** Props to spread onto the trigger `<button>` for the combobox role and keyboard handling. */
  const triggerAriaProps = {
    role: 'combobox' as const,
    'aria-haspopup': 'listbox' as const,
    'aria-expanded': isOpen,
    'aria-controls': getListboxId(inputId),
    'aria-activedescendant': isOpen && highlightedOptionIndex >= 0 ? getOptionId(inputId, highlightedOptionIndex) : undefined,
  }

  return {
    isOpen,
    highlightedOptionIndex,
    containerRef,
    triggerRef,
    triggerAriaProps,
    openDropdown,
    closeDropdown,
    toggleDropdown,
    handleTriggerKeyDown,
  }
}
