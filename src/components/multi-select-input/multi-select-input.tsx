import type { FC } from 'react'
import type { FormFieldBaseProps, SelectOption } from '@/shared/utils/input-types'
import { DropdownField } from '@/shared/features/dropdown-field/dropdown-field'
import { useInputState } from '@/shared/hooks/use-input-state'
import styles from './styles/multi-select-input.module.scss'

const noSelectedValues: string[] = []

export interface MultiSelectInputProps extends Omit<FormFieldBaseProps, 'value' | 'initialValue' | 'onChange'> {
  /** The list of options to display in the dropdown. */
  options: SelectOption[]
  /** Text shown in the trigger. Stays visible after selecting, as in the Figma design. */
  placeholder?: string
  /** Selected option values. If provided, the consumer manages state and must also pass `onChange`. */
  value?: string[]
  /** Initially selected values for uncontrolled mode. Ignored when `value` is provided. @default [] */
  initialValue?: string[]
  /** Called with the new list of selected values, in the order they were selected. */
  onChange?: (selectedValues: string[]) => void
}

/**
 * Dropdown for choosing any number of options. Choosing an option toggles it and keeps the
 * list open. The trigger keeps showing the placeholder — render the selection elsewhere
 * (e.g. as `Pill`s). Screen readers hear the selected count from the trigger and each
 * option's `aria-selected` state.
 *
 * @param props - {@link MultiSelectInputProps}
 */
export const MultiSelectInput: FC<MultiSelectInputProps> = ({
  value,
  initialValue = noSelectedValues,
  onChange,
  size = 'md',
  options,
  placeholder,
  ...dropdownFieldProps
}) => {
  const { currentValue: selectedValues, handleChange } = useInputState(value, initialValue, onChange)

  const toggleOption = (optionValue: string) => {
    handleChange(selectedValues.includes(optionValue)
      ? selectedValues.filter(selectedValue => selectedValue !== optionValue)
      : [...selectedValues, optionValue])
  }

  return (
    <DropdownField
      {...dropdownFieldProps}
      size={size}
      options={options}
      triggerContent={
        <>
          {placeholder}
          {selectedValues.length > 0 && <span className={styles['selected-count']}>, {selectedValues.length} selected</span>}
        </>
      }
      isShowingPlaceholder
      isOptionSelected={optionValue => selectedValues.includes(optionValue)}
      onChooseOption={toggleOption}
      closeOnChoose={false}
      multiselectable
    />
  )
}
