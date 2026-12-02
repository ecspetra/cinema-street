import { fetchItemData } from '@/handlers/fetchItemData'
import { ItemCollectionType } from '@/constants/enum'

export const getCover = async (
	itemId: number,
	collectionType: ItemCollectionType
): Promise<string> => {
	const result = await fetchItemData(collectionType, itemId)
	return result.poster_path ?? result.profile_path ?? ''
}
