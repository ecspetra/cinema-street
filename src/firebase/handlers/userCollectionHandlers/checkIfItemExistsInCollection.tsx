import { UserCollections } from '@/constants/enum'
import { get, ref } from 'firebase/database'
import { auth, database } from '@/firebase/config'

export const checkIfItemExistsInCollection = async (
	itemId: number,
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
): Promise<boolean> => {
	const currentUserId = auth.currentUser?.uid
	if (!currentUserId) return false

	const snapshot = await get(
		ref(
			database,
			`users/${currentUserId}/collection/${collectionType}/${itemId}`
		)
	)
	return snapshot.exists()
}
