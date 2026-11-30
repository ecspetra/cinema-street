import { UserCollections } from '@/constants/enum'
import { ref, remove } from 'firebase/database'
import { auth, database } from '@/firebase/config'

export const removeCollectionItem = async (
	itemId: number,
	collectionType: UserCollections
) => {
	const currentUser = auth.currentUser
	const currentUserId = currentUser?.uid
	const collectionPathForRemovedItem = `users/${currentUserId}/collection/${collectionType}/${itemId}`
	const collectionRefForRemovedItem = ref(
		database,
		collectionPathForRemovedItem
	)

	await remove(collectionRefForRemovedItem)
	return true
}
