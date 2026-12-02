import { UserCollections } from '@/constants/enum'
import { ref, set } from 'firebase/database'
import { auth, database } from '@/firebase/config'

export const createNewCollectionItem = async (
	itemId: number,
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
) => {
	const currentUserId = auth.currentUser?.uid
	if (!currentUserId) throw new Error('Not signed in')

	await set(
		ref(
			database,
			`users/${currentUserId}/collection/${collectionType}/${itemId}`
		),
		{ id: itemId }
	)
}
