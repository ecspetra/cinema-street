import { ref, remove } from 'firebase/database'
import { database } from '@/firebase/config'

// Earlier versions stored the email in the publicly readable profile.
// It now lives only in Firebase Auth, so drop any copy left in the database.
export const removeEmailFromStorage = async (userId: string) => {
	await remove(ref(database, `users/${userId}/info/email`))
}
