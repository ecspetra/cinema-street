import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth } from '@/firebase/config'
import { addUserToStorage } from '@/firebase/handlers/profileHandlers/addUserToStorage'

// Creating the account also signs the new user in
export const signUp = async (
	email: string,
	password: string,
	displayName: string
) => {
	const { user } = await createUserWithEmailAndPassword(auth, email, password)
	const photoURL = `https://api.dicebear.com/5.x/thumbs/svg?seed=${user.uid}`

	await updateProfile(user, { displayName, photoURL })
	await addUserToStorage(user)
}
