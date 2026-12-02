import { ref, update } from 'firebase/database'
import { auth, database } from '@/firebase/config'

// Friendship is mutual, so both users' lists are written in one update
export const createNewFriend = async (newFriendId: string) => {
	const currentUserId = auth.currentUser?.uid
	if (!currentUserId) throw new Error('Not signed in')

	await update(ref(database), {
		[`users/${currentUserId}/friends/${newFriendId}`]: newFriendId,
		[`users/${newFriendId}/friends/${currentUserId}`]: currentUserId,
	})
}
