import { get, ref } from 'firebase/database'
import { auth, database } from '@/firebase/config'

export const checkIfUserExistsInFriendsCollection = async (
	friendId: string
): Promise<boolean> => {
	const currentUserId = auth.currentUser?.uid
	if (!currentUserId) return false

	const snapshot = await get(
		ref(database, `users/${currentUserId}/friends/${friendId}`)
	)
	return snapshot.exists()
}
