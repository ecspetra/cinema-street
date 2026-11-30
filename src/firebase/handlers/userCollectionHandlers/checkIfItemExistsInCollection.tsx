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
	const currentUser = auth.currentUser
	const currentUserId = currentUser?.uid
	const collectionPathForItem = `users/${currentUserId}/collection/${collectionType}/${itemId}`
	const collectionRefForItem = ref(database, collectionPathForItem)

	const snapshot = await get(collectionRefForItem)
	return snapshot.exists()
}
