import { DataSnapshot, onValue, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { IAllReactions, IReaction } from '../../../../interfaces'
import {
	getReactionsPath,
	IReactionTarget,
} from '@/firebase/handlers/reactionHandlers/reactionPaths'

const toReactions = (snapshot: DataSnapshot): IReaction[] => {
	const reactions: IReaction[] = []

	snapshot.forEach(childSnapshot => {
		reactions.push({ key: childSnapshot.key!, data: childSnapshot.val() })
	})

	return reactions
}

// Keeps likes and dislikes of a review or reply in sync. The callback also
// receives the current values right away.
export const reviewOrReplyReactionsListener = (
	target: IReactionTarget,
	onChange: (reactions: IAllReactions) => void
) =>
	onValue(ref(database, getReactionsPath(target)), snapshot => {
		onChange({
			likes: toReactions(snapshot.child('likes')),
			dislikes: toReactions(snapshot.child('dislikes')),
		})
	})
