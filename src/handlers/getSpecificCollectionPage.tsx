import { ItemCollectionType } from '@/constants/enum'
import { COLLECTION_PAGE, getCollectionLink } from '@/constants/paths'
import { IFetchedResult, IItemCard } from '../../interfaces'
import { getCollectionItemsList } from '@/firebase/handlers/userCollectionHandlers/getCollectionItemsList'

export const SPECIFIC_COLLECTION_PAGE_SIZE = 20

export const getSpecificCollectionPage = async (
	userIdFromUrl: string | undefined,
	collectionType: ItemCollectionType,
	userId: string | undefined,
	redirect: (url: string) => void
): Promise<IFetchedResult<IItemCard> | null> => {
	if (!userId) {
		redirect(COLLECTION_PAGE)
		return null
	}

	const ownCollectionPage = getCollectionLink(userId)

	if (userId !== userIdFromUrl) {
		redirect(ownCollectionPage)
		return null
	}

	const collectionItemsList = await getCollectionItemsList(
		userIdFromUrl,
		collectionType,
		SPECIFIC_COLLECTION_PAGE_SIZE
	)

	if (!collectionItemsList.items.length) {
		redirect(ownCollectionPage)
		return null
	}

	return collectionItemsList as IFetchedResult<IItemCard>
}
