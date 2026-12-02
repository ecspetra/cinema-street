import { ITag } from '../../../../interfaces'
import { auth } from '@/firebase/config'
import { updateUserInStorage } from '@/firebase/handlers/profileHandlers/updateUserInStorage'

export const updateUserProfileGenres = async (favoriteGenres: ITag[]) => {
	const currentUserId = auth.currentUser?.uid
	if (!currentUserId) throw new Error('Not signed in')

	await updateUserInStorage({ favoriteGenres }, currentUserId)
}
