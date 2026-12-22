import { useId, type FC, type ReactNode } from 'react'
import styles from './styles/note-card.module.scss'

export interface NoteCardProps {
  /**
   * Text shown in the blue title bar. Also used as the card's accessible name.
   * @default 'Note'
   */
  title?: string
  /**
   * Body content of the note.
   */
  children: ReactNode
  /**
   * Optional additional class names.
   */
  className?: string
}

/**
 * Card with a blue title bar, used to call out supporting information.
 * Renders an `<aside>` labelled by its title.
 *
 * @param props - {@link NoteCardProps}
 */
export const NoteCard: FC<NoteCardProps> = ({ title = 'Note', children, className }) => {
  const titleId = useId()

  return (
    <aside aria-labelledby={titleId} className={[styles['note-card'], className].filter(Boolean).join(' ')}>
      <p id={titleId} className={styles['title']}>{title}</p>
      <div className={styles['content']}>{children}</div>
    </aside>
  )
}
