import { auth } from '@/firebase/config'
import {
	EmailAuthProvider,
	reauthenticateWithCredential,
	updateEmail,
	updatePassword,
} from 'firebase/auth'

export const updateUserCredential = async (credentials: {
	email: string
	oldPassword: string
	newPassword: string
}) => {
	const currentUser = auth.currentUser
	if (!currentUser?.email) throw new Error('Not signed in')

	await reauthenticateWithCredential(
		currentUser,
		EmailAuthProvider.credential(currentUser.email, credentials.oldPassword)
	)
	await updateEmail(currentUser, credentials.email)
	await updatePassword(currentUser, credentials.newPassword)
}
