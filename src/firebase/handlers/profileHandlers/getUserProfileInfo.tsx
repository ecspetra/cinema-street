import { IUserRecord } from '../../../../interfaces'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'

// Resolves to null when the user does not exist (for example, a deleted account)
export const getUserProfileInfo = async (
	userId: string
): Promise<IUserRecord | null> => {
	const snapshot = await get(ref(database, `users/${userId}`))
	return snapshot.exists() ? snapshot.val() : null
}
