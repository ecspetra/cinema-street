import { UserCollections } from '@/constants/enum'
import {
	COLLECTION_PAGE,
	CURRENT_USER_COLLECTION_PAGE,
} from '@/constants/paths'
import { IFetchedResult, IItemCard } from '../../interfaces'
import { getCollectionItemsList } from '@/firebase/handlers/userCollectionHandlers/getCollectionItemsList'

export const getSpecificCollectionPage = async (
	userIdFromUrl: string,
	collectionType:
		| UserCollections.movie
		| UserCollections.person
		| UserCollections.tv
		| UserCollections.marks,
	userId: string | undefined,
	redirect: (url: string) => void
): Promise<IFetchedResult<IItemCard> | null> => {
	// Not logged in: the general collection page shows the sign-in prompt
	if (!userId) {
		redirect(COLLECTION_PAGE)
		return null
	}

	const ownCollectionPage = CURRENT_USER_COLLECTION_PAGE.replace(
		'{userId}',
		userId
	)

	if (!userIdFromUrl || userId !== userIdFromUrl) {
		redirect(ownCollectionPage)
		return null
	}

	try {
		const collectionItemsList = await getCollectionItemsList(
			userIdFromUrl,
			collectionType,
			20
		)
		const isEmptyCollectionTypePage = !collectionItemsList.items.length

		if (isEmptyCollectionTypePage) {
			redirect(ownCollectionPage)
			return null
		}
		return collectionItemsList as IFetchedResult<IItemCard>
	} catch (error) {
		return null
	}
}
