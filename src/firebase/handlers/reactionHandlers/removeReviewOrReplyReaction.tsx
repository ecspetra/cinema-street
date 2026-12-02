import { ref, update } from 'firebase/database'
import { database } from '@/firebase/config'
import {
	getReactionsPath,
	getUserReactionsPath,
	IReactionTarget,
	REACTION_LISTS,
	ReactionType,
} from '@/firebase/handlers/reactionHandlers/reactionPaths'

export const removeReviewOrReplyReaction = async (
	userId: string,
	itemConfig: IReactionTarget & { reactionType: ReactionType }
) => {
	const { reactionType, ...target } = itemConfig
	const list = REACTION_LISTS[reactionType]

	await update(ref(database), {
		[`${getUserReactionsPath(userId, target)}/${list}/${userId}`]: null,
		[`${getReactionsPath(target)}/${list}/${userId}`]: null,
	})
}
