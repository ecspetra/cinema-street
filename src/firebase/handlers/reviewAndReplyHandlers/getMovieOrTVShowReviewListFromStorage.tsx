import { UserCollections, MediaCollectionType } from '@/constants/enum'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { IReviewItemCard } from '../../../../interfaces'
import { getItemReviewsPath } from '@/firebase/handlers/reviewAndReplyHandlers/reviewPaths'

export const getMovieOrTVShowReviewListFromStorage = async (
	reviewedItemId: string,
	collectionType: UserCollections.reviews | UserCollections.replies,
	reviewedItemCollectionType: MediaCollectionType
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
		return []
	}
}
