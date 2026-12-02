import { UserCollections } from '@/constants/enum'
import { ref, remove } from 'firebase/database'
import { auth, database } from '@/firebase/config'

export const removeCollectionItem = async (
	itemId: number,
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
) => {
	const currentUserId = auth.currentUser?.uid
	if (!currentUserId) throw new Error('Not signed in')

	await remove(
		ref(
			database,
			`users/${currentUserId}/collection/${collectionType}/${itemId}`
		)
	)
}
