import { useEffect, useState, type RefObject } from 'react'

/**
 * Tracks whether an element's text is wider than the element, updating as the element resizes.
 *
 * @param elementRef - Ref to the element that hides its overflowing text.
 * @param text - The element's text. Truncation is measured again when it changes.
 * @returns `true` while the text is cut off.
 */
export const useIsTruncated = (elementRef: RefObject<HTMLElement | null>, text: string): boolean => {
  const [isTruncated, setIsTruncated] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    // jsdom has no ResizeObserver (or layout), so nothing is truncated in unit tests
    if (!element || typeof ResizeObserver === 'undefined') return

    // Also runs once as soon as observing starts
    const resizeObserver = new ResizeObserver(() => setIsTruncated(element.scrollWidth > element.clientWidth))
    resizeObserver.observe(element)
    return () => resizeObserver.disconnect()
  }, [elementRef, text])

  return isTruncated
}
