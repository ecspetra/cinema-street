import { UserCollections } from '@/constants/enum'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { IReviewItemCard } from '../../../../interfaces'

export const getReviewFromAnotherUserCollection = async (
	reviewAuthorId: string,
	reviewId: string,
	collectionType: UserCollections.movie | UserCollections.tv
): Promise<IReviewItemCard | null> => {
	try {
		const snapshot = await get(
			ref(
				database,
				`users/${reviewAuthorId}/collection/reviews/${collectionType}/${reviewId}`
			)
		)

		return snapshot.exists() ? snapshot.val() : null
	} catch {
		return null
	}
}
