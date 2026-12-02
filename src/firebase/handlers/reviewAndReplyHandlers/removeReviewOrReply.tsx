import { UserCollections } from '@/constants/enum'
import { get, ref, update } from 'firebase/database'
import { database } from '@/firebase/config'
import { getReactionsPath } from '@/firebase/handlers/reactionHandlers/reactionPaths'
import {
	getItemReviewsPath,
	getUserReviewsPath,
	IReviewLocation,
} from '@/firebase/handlers/reviewAndReplyHandlers/reviewPaths'

// Paths of the replies to a review, so they are removed together with it
const getReplyPaths = async (
	repliesPath: string,
	reviewId: string
): Promise<string[]> => {
	const snapshot = await get(ref(database, repliesPath))
	const paths: string[] = []

	snapshot.forEach(childSnapshot => {
		if (childSnapshot.val()?.reviewId === reviewId) {
			paths.push(`${repliesPath}/${childSnapshot.key}`)
		}
	})

	return paths
}

export const removeReviewOrReply = async (
	itemId: string,
	itemConfig: IReviewLocation & { userId: string }
) => {
	const { userId, ...location } = itemConfig
	const removals: Record<string, null> = {
		[`${getUserReviewsPath(userId, location)}/${itemId}`]: null,
		[`${getItemReviewsPath(location)}/${itemId}`]: null,
		[getReactionsPath({
			...location,
			reviewedItemId: Number(location.reviewedItemId),
			reviewId: itemId,
		})]: null,
	}

	if (location.collectionType === UserCollections.reviews) {
		const repliesLocation = {
			...location,
			collectionType: UserCollections.replies as const,
		}
		const replyPaths = (
			await Promise.all([
				getReplyPaths(getItemReviewsPath(repliesLocation), itemId),
				getReplyPaths(getUserReviewsPath(userId, repliesLocation), itemId),
			])
		).flat()

		replyPaths.forEach(path => {
			removals[path] = null
		})
	}

	await update(ref(database), removals)
}
