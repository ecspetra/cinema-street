import { auth } from '@/firebase/config'
import {
	EmailAuthProvider,
	reauthenticateWithCredential,
	updateEmail,
	updatePassword,
} from 'firebase/auth'
import { updateUserInStorage } from '@/firebase/handlers/profileHandlers/updateUserInStorage'

export const updateUserCredential = async (credentials: {
	email: string
	oldPassword: string
	newPassword: string
}) => {
	const currentUser = auth.currentUser
	if (!currentUser?.email) throw new Error('Not signed in')

	// Changing the email or password needs a recent sign-in
	await reauthenticateWithCredential(
		currentUser,
		EmailAuthProvider.credential(currentUser.email, credentials.oldPassword)
	)
	await updateEmail(currentUser, credentials.email)
	await updatePassword(currentUser, credentials.newPassword)
	await updateUserInStorage({ email: credentials.email }, currentUser.uid)
}
