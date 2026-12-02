import { useEffect, useState } from 'react'
import useScrollToTop from '@/hooks/useScrollToTop'

// Time for the smooth scroll back to the list before it collapses
const COLLAPSE_DELAY_MS = 600

// Shows the first few items of a list with a button to show all of them
const useItemsToShow = <T,>(
	items: T[],
	initialItemsLength: number,
	scrollOffset: number = 100
) => {
	const [isExpanded, setIsExpanded] = useState<boolean>(false)
	const { listRef, scrollToTop } = useScrollToTop(scrollOffset)

	// A new list starts collapsed
	useEffect(() => setIsExpanded(false), [items])

	const toggleItemsToShow = () => {
		if (!isExpanded) {
			setIsExpanded(true)
			return
		}

		scrollToTop()
		setTimeout(() => setIsExpanded(false), COLLAPSE_DELAY_MS)
	}

	return {
		itemsToShow: isExpanded ? items : items.slice(0, initialItemsLength),
		toggleItemsToShow,
		isShowMoreButton: items.length > initialItemsLength,
		buttonText: isExpanded ? 'Show less' : 'Show all',
		listRef,
	}
}

export default useItemsToShow
