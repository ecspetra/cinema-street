// Appends new items to a list, skipping those already in it. TMDB pages can
// overlap when the ranking changes between requests.
export const mergeUniqueById = <T extends { id: number | string }>(
	items: T[],
	newItems: T[]
): T[] => {
	const existingIds = new Set(items.map(item => item.id))

	return [...items, ...newItems.filter(item => !existingIds.has(item.id))]
}
