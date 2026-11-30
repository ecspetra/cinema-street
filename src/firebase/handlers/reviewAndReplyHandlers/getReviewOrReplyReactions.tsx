import { UserCollections } from '@/constants/enum'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { IReaction } from '../../../../interfaces'

export const getReviewOrReplyReactions = async (
	itemId: string,
	itemConfig: {
		reviewedItemId: number
		collectionType: UserCollections.reviews | UserCollections.replies
		reviewedItemCollectionType: UserCollections.movie | UserCollections.tv
	}
) => {
	const { reviewedItemId, collectionType, reviewedItemCollectionType } =
		itemConfig
	const collectionPathForLikes = `reviewsReactions/${reviewedItemCollectionType}/${reviewedItemId}/${collectionType}/${itemId}/likes/`
	const collectionPathForDislikes = `reviewsReactions/${reviewedItemCollectionType}/${reviewedItemId}/${collectionType}/${itemId}/dislikes/`
	const collectionRefForLikes = ref(database, collectionPathForLikes)
	const collectionRefForDislikes = ref(database, collectionPathForDislikes)

	const getReactions = async (
		reactionsRef: typeof collectionRefForLikes
	): Promise<IReaction[]> => {
		const snapshot = await get(reactionsRef)
		const reactions: IReaction[] = []

		snapshot.forEach(childSnapshot => {
			reactions.push({ key: childSnapshot.key, data: childSnapshot.val() })
		})

		return reactions
	}

	const [likes, dislikes] = await Promise.all([
		getReactions(collectionRefForLikes),
		getReactions(collectionRefForDislikes),
	])

	return { likes, dislikes }
}
