import { auth } from '@/firebase/config'
import { updateProfile } from 'firebase/auth'
import { updateUserInStorage } from '@/firebase/handlers/profileHandlers/updateUserInStorage'

export const updateUserProfileIcon = async (photoURL: string) => {
	const currentUser = auth.currentUser
	if (!currentUser) throw new Error('Not signed in')

	await updateProfile(currentUser, { photoURL })
	await updateUserInStorage({ photoURL }, currentUser.uid)
}
