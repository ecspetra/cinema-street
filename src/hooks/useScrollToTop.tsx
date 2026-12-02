import { useCallback, useRef } from 'react'

// Scrolls the window so the referenced element sits offset pixels below the top
const useScrollToTop = (offset = 0) => {
	const listRef = useRef<HTMLDivElement | null>(null)

	const scrollToTop = useCallback(() => {
		if (!listRef.current) return

		window.scrollTo({
			top:
				window.scrollY + listRef.current.getBoundingClientRect().top - offset,
			behavior: 'smooth',
		})
	}, [offset])

	return { listRef, scrollToTop }
}

export default useScrollToTop
