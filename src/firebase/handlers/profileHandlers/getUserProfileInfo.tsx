import { IFullUserInfo } from '../../../../interfaces'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'

export const getUserProfileInfo = async (
	userId: string
): Promise<IFullUserInfo> => {
	const userPath = `users/${userId}`
	const userRef = ref(database, userPath)

	const snapshot = await get(userRef)
	return snapshot.exists() ? snapshot.val() : null
}
