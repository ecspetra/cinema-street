import { useCallback, useRef } from 'react'

const useScrollToTop = (offset = 0) => {
	const listRef = useRef<HTMLDivElement | null>(null)

	const scrollToTop = useCallback(() => {
		if (!listRef.current) return

		window.scrollTo({
			top:
				window.scrollY +
				listRef.current.getBoundingClientRect().top -
				offset,
			behavior: 'smooth',
		})
	}, [offset])

	return { listRef, scrollToTop }
}

export default useScrollToTop
