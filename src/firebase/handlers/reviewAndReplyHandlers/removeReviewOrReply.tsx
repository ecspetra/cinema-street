import { UserCollections } from '@/constants/enum'
import { get, ref, remove } from 'firebase/database'
import { database } from '@/firebase/config'
import { removeAllReviewOrReplyReactions } from '@/firebase/handlers/reactionHandlers/removeAllReviewOrReplyReactions'

export const removeReviewOrReply = async (
	itemId: string,
	itemConfig: {
		reviewedItemId: number
		userId: string
		collectionType: UserCollections.reviews | UserCollections.replies
		reviewedItemCollectionType: UserCollections.movie | UserCollections.tv
	}
) => {
	const {
		reviewedItemId,
		userId,
		collectionType,
		reviewedItemCollectionType,
	} = itemConfig
	const collectionPathForReviewOrReply = `users/${userId}/collection/${collectionType}/${reviewedItemCollectionType}/${itemId}`
	const generalCollectionPathForReviewOrReply = `${reviewedItemCollectionType}/${reviewedItemId}/${collectionType}/${itemId}`
	const collectionRefForReviewOrReply = ref(
		database,
		collectionPathForReviewOrReply
	)
	const generalCollectionRefForReviewOrReply = ref(
		database,
		generalCollectionPathForReviewOrReply
	)

	if (collectionType === UserCollections.reviews) {
		const removeRepliesForReview = async (isUserCollection: boolean) => {
			const repliesPath = isUserCollection
				? `users/${userId}/collection/replies/${reviewedItemCollectionType}`
				: `${reviewedItemCollectionType}/${reviewedItemId}/replies`
			const snapshot = await get(ref(database, repliesPath))
			const removals: Promise<void>[] = []

			snapshot.forEach(childSnapshot => {
				if (childSnapshot.val().reviewId === itemId) {
					removals.push(
						remove(ref(database, `${repliesPath}/${childSnapshot.key}`))
					)
				}
			})

			await Promise.all(removals)
		}

		await removeRepliesForReview(false)
		await removeRepliesForReview(true)
	}

	await remove(collectionRefForReviewOrReply)
	await remove(generalCollectionRefForReviewOrReply)
	await removeAllReviewOrReplyReactions(
		userId,
		itemId,
		reviewedItemId,
		collectionType,
		reviewedItemCollectionType
	)

	return true
}
