import { fetchItemData } from '@/handlers/fetchItemData'
import { createItemCard } from '@/handlers/createItemCard'
import { UserCollections } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

// Cards for movies, TV shows or persons saved in a collection. Items that
// TMDB no longer returns are skipped.
export const getCollectionItemsInfo = async (
	itemIds: string[],
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
): Promise<IItemCard[]> => {
	const itemsInfo = await Promise.all(
		itemIds.map(itemId =>
			fetchItemData(collectionType, itemId).catch(() => null)
		)
	)

	return createItemCard(itemsInfo.filter(Boolean))
}
