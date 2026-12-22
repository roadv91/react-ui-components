import type { FC } from 'react'
import type { FormFieldBaseProps, SelectOption } from '@/shared/utils/input-types'
import { DropdownField } from '@/shared/features/dropdown-field/dropdown-field'
import { useInputState } from '@/shared/hooks/use-input-state'

export interface SelectInputProps extends FormFieldBaseProps {
  /** The list of options to display in the dropdown. */
  options: SelectOption[]
  /** Placeholder text shown when no option is selected. */
  placeholder?: string
}

/**
 * Custom single-select dropdown. Uses the ARIA combobox + listbox pattern instead of a native
 * `<select>` so options can be styled to match `MenuItem`. Choosing an option closes the list
 * and returns focus to the trigger.
 *
 * @param props - {@link SelectInputProps}
 */
export const SelectInput: FC<SelectInputProps> = ({
  value,
  initialValue = '',
  onChange,
  size = 'md',
  options,
  placeholder,
  ...dropdownFieldProps
}) => {
  const { currentValue, handleChange } = useInputState(value, initialValue, onChange)
  const selectedOption = options.find(option => option.value === currentValue)

  return (
    <DropdownField
      {...dropdownFieldProps}
      size={size}
      options={options}
      triggerContent={selectedOption?.label ?? placeholder}
      isShowingPlaceholder={!selectedOption}
      isOptionSelected={optionValue => optionValue === currentValue}
      onChooseOption={handleChange}
      closeOnChoose
    />
  )
}
