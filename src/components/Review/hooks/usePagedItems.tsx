import { useState } from 'react'

// Shows a list a few items at a time
const usePagedItems = <T,>(items: T[], pageSize: number) => {
	const [visibleCount, setVisibleCount] = useState<number>(pageSize)
	const hasHiddenItems = visibleCount < items.length

	return {
		visibleItems: items.slice(0, visibleCount),
		isShowMoreButton: items.length > pageSize,
		buttonText: hasHiddenItems ? 'Show more' : 'Show less',
		toggleVisibleItems: () =>
			setVisibleCount(count =>
				hasHiddenItems ? Math.min(count + pageSize, items.length) : pageSize
			),
		isCollapsing: !hasHiddenItems,
	}
}

export default usePagedItems
