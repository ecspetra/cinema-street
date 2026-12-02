import { UserCollections } from '@/constants/enum'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { IReviewItemCard } from '../../../../interfaces'
import { getItemReviewsPath } from '@/firebase/handlers/reviewAndReplyHandlers/reviewPaths'

export const getMovieOrTVShowReviewListFromStorage = async (
	reviewedItemId: string,
	collectionType: UserCollections.reviews | UserCollections.replies,
	reviewedItemCollectionType: UserCollections.movie | UserCollections.tv
): Promise<IReviewItemCard[]> => {
	try {
		const snapshot = await get(
			ref(
				database,
				getItemReviewsPath({
					reviewedItemId,
					collectionType,
					reviewedItemCollectionType,
				})
			)
		)

		return snapshot.exists() ? Object.values(snapshot.val()) : []
	} catch {
		// Reviews from the site are optional on the page
		return []
	}
}
