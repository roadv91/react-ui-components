/**
 * Story-only helper: the dropdown option that the arrow keys are on, or `null` when there is none.
 * Focus stays on the trigger, which points to the option through `aria-activedescendant`.
 * Not exported from the library.
 *
 * @param trigger - The dropdown's combobox button.
 */
export const getHighlightedOption = (trigger: HTMLElement) =>
  document.getElementById(trigger.getAttribute('aria-activedescendant') ?? '')
