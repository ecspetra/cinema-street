import { ref, update } from 'firebase/database'
import { database } from '@/firebase/config'
import { IUser } from '../../../../interfaces'

export const updateUserInStorage = async (
	updatedFields: Partial<IUser>,
	userId: string
) => {
	await update(ref(database, `users/${userId}/info`), updatedFields)
}
