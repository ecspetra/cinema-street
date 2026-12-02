import { auth } from '@/firebase/config'
import { updateProfile } from 'firebase/auth'
import { updateUserInStorage } from '@/firebase/handlers/profileHandlers/updateUserInStorage'

export const updateUserProfileInfo = async (info: {
	displayName: string
	country: string
	dateOfBirth: string
	about: string
}) => {
	const currentUser = auth.currentUser
	if (!currentUser) throw new Error('Not signed in')

	await updateProfile(currentUser, { displayName: info.displayName })
	await updateUserInStorage(info, currentUser.uid)
}
