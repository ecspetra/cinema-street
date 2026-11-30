import { get, ref } from 'firebase/database'
import { auth, database } from '@/firebase/config'

export const checkIfUserExistsInFriendsCollection = async (
	friendId: string
): Promise<boolean> => {
	const currentUser = auth.currentUser
	const currentUserId = currentUser?.uid
	const currentUserFriendsCollectionPath = `users/${currentUserId}/friends/${friendId}`
	const currentUserFriendsCollectionRef = ref(
		database,
		currentUserFriendsCollectionPath
	)

	const snapshot = await get(currentUserFriendsCollectionRef)
	return snapshot.exists()
}
