export const mergeUniqueById = <T extends { id: number | string }>(
	items: T[],
	newItems: T[]
): T[] => {
	const existingIds = new Set(items.map(item => item.id))

	return [...items, ...newItems.filter(item => !existingIds.has(item.id))]
}
