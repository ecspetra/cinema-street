import { UserCollections } from '@/constants/enum'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { IReviewItemCard } from '../../../../interfaces'

// Reviews or replies from a user's collection, for movies and TV shows together
export const getReviewsOrRepliesFromUserCollection = async (
	collectionOwnerId: string,
	collectionType: UserCollections.reviews | UserCollections.replies
): Promise<IReviewItemCard[]> => {
	const snapshot = await get(
		ref(database, `users/${collectionOwnerId}/collection/${collectionType}`)
	)
	const itemsByType: Record<string, Record<string, IReviewItemCard>> =
		snapshot.val() ?? {}

	return Object.values(itemsByType).flatMap(items => Object.values(items))
}
