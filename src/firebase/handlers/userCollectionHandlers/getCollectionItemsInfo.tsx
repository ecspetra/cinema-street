import { fetchItemData } from '@/handlers/fetchItemData'
import { createItemCard } from '@/handlers/createItemCard'
import { ItemCollectionType } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

export const getCollectionItemsInfo = async (
	itemIds: string[],
	collectionType: ItemCollectionType
): Promise<IItemCard[]> => {
	const itemsInfo = await Promise.all(
		itemIds.map(itemId =>
			fetchItemData(collectionType, itemId).catch(() => null)
		)
	)

	return createItemCard(itemsInfo.filter(Boolean))
}
