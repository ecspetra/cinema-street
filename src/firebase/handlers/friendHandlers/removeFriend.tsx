import { ref, remove } from 'firebase/database'
import { auth, database } from '@/firebase/config'

export const removeFriend = async (friendId: string): Promise<boolean> => {
	const currentUser = auth.currentUser
	const currentUserId = currentUser?.uid
	const friendsCollectionPathForCurrentUser = `users/${currentUserId}/friends/${friendId}`
	const friendsCollectionPathForRemovedFriend = `users/${friendId}/friends/${currentUserId}`
	const friendsCollectionRefForCurrentUser = ref(
		database,
		friendsCollectionPathForCurrentUser
	)
	const friendsCollectionRefForNewFriend = ref(
		database,
		friendsCollectionPathForRemovedFriend
	)

	await remove(friendsCollectionRefForCurrentUser)
	await remove(friendsCollectionRefForNewFriend)
	return true
}
