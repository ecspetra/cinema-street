import { UserCollections } from '@/constants/enum'
import { ref, remove } from 'firebase/database'
import { database } from '@/firebase/config'

export const removeReviewOrReplyReaction = async (
	userId: string,
	itemConfig: {
		reviewId: string
		reviewedItemId: number
		collectionType: UserCollections.reviews | UserCollections.replies
		reactionType: 'like' | 'dislike'
		reviewedItemCollectionType: UserCollections.movie | UserCollections.tv
	}
) => {
	const {
		reviewId,
		reviewedItemId,
		collectionType,
		reactionType,
		reviewedItemCollectionType,
	} = itemConfig
	const reactionId = userId
	const reactionTypeToRemove = reactionType === 'like' ? 'likes' : 'dislikes'
	const collectionPathForUserReaction = `users/${userId}/collection/${collectionType}/${reviewedItemCollectionType}/${reviewId}/${reactionTypeToRemove}/${reactionId}`
	const generalCollectionPathForUserReaction = `reviewsReactions/${reviewedItemCollectionType}/${reviewedItemId}/${collectionType}/${reviewId}/${reactionTypeToRemove}/${reactionId}`

	const collectionRefForUserReaction = ref(
		database,
		collectionPathForUserReaction
	)
	const generalCollectionRefForUserReaction = ref(
		database,
		generalCollectionPathForUserReaction
	)

	await remove(collectionRefForUserReaction)
	await remove(generalCollectionRefForUserReaction)
	return true
}
