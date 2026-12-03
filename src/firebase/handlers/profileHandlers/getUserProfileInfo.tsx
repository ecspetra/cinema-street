import { IUserRecord } from '../../../../interfaces'
import { get, ref } from 'firebase/database'
import { database } from '@/firebase/config'

export const getUserProfileInfo = async (
	userId: string
): Promise<IUserRecord | null> => {
	const snapshot = await get(ref(database, `users/${userId}`))
	if (!snapshot.exists()) return null

	const record: IUserRecord = snapshot.val()
	// Profiles created before the email moved out of the database may still
	// carry it; never pass it on to page props
	if (record.info) delete (record.info as { email?: string }).email

	return record
}
