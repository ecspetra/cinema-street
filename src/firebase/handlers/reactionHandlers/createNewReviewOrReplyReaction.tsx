import { ref, update } from 'firebase/database'
import { database } from '@/firebase/config'
import {
	getReactionsPath,
	getUserReactionsPath,
	IReactionTarget,
	REACTION_LISTS,
	ReactionType,
} from '@/firebase/handlers/reactionHandlers/reactionPaths'

// Adds a like or dislike and removes the opposite reaction in one update
export const createNewReviewOrReplyReaction = async (
	userId: string,
	itemConfig: IReactionTarget & { reactionType: ReactionType }
) => {
	const { reactionType, ...target } = itemConfig
	const added = REACTION_LISTS[reactionType]
	const removed = REACTION_LISTS[reactionType === 'like' ? 'dislike' : 'like']
	const reactionsPath = getReactionsPath(target)
	const userReactionsPath = getUserReactionsPath(userId, target)

	await update(ref(database), {
		[`${userReactionsPath}/${added}/${userId}`]: target.reviewId,
		[`${reactionsPath}/${added}/${userId}`]: target.reviewId,
		[`${userReactionsPath}/${removed}/${userId}`]: null,
		[`${reactionsPath}/${removed}/${userId}`]: null,
	})
}
