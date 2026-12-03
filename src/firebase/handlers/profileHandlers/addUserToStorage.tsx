import { ref, set } from 'firebase/database'
import { database } from '@/firebase/config'
import { User } from 'firebase/auth'

export const addUserToStorage = async (newUser: User) => {
	await set(ref(database, `users/${newUser.uid}`), {
		info: {
			displayName: newUser.displayName,
			id: newUser.uid,
			photoURL: newUser.photoURL,
		},
	})
}
