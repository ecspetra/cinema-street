import { ref, update } from 'firebase/database'
import { auth, database } from '@/firebase/config'

export const removeFriend = async (friendId: string) => {
	const currentUserId = auth.currentUser?.uid
	if (!currentUserId) throw new Error('Not signed in')

	await update(ref(database), {
		[`users/${currentUserId}/friends/${friendId}`]: null,
		[`users/${friendId}/friends/${currentUserId}`]: null,
	})
}
