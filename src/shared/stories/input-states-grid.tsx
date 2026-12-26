import type { CSSProperties, ReactNode } from 'react'
import type { InputSize } from '@/shared/utils/input-types'

/** One column of the grid: a state name and the props that produce it. */
export interface InputStateExample<InputProps> {
  key: string
  heading: string
  props: Partial<InputProps>
}

interface InputStatesGridProps<InputProps> {
  /** Columns to show, e.g. default / required / error / disabled. */
  states: InputStateExample<InputProps>[]
  /** Renders one input for a size + state. `inputId` is unique per cell. */
  renderInput: (inputId: string, size: InputSize, stateProps: Partial<InputProps>) => ReactNode
}

const inputSizes: InputSize[] = ['md', 'sm']
const cellStyle: CSSProperties = { display: 'flex', flexDirection: 'column', gap: '4px' }
const headingStyle: CSSProperties = { fontSize: '11px', fontFamily: 'Open Sans, sans-serif', color: 'var(--primitive-grey-800)', textTransform: 'uppercase', letterSpacing: '0.05em' }

/**
 * Story-only helper: a grid of every state (columns) × size (rows) for an input component.
 * Not exported from the library.
 */
export const InputStatesGrid = <InputProps,>({ states, renderInput }: InputStatesGridProps<InputProps>) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${states.length}, 220px)`, gap: '32px', alignItems: 'start' }}>
    {states.map(state => <span key={state.key} style={headingStyle}>{state.heading}</span>)}
    {inputSizes.flatMap(size => states.map(state => (
      <div key={`${size}-${state.key}`} style={cellStyle}>
        <span style={headingStyle}>{size}</span>
        {renderInput(`${size}-${state.key}`, size, state.props)}
      </div>
    )))}
  </div>
)
