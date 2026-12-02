import { UserCollections } from '@/constants/enum'
import { onChildRemoved, ref } from 'firebase/database'
import { database } from '@/firebase/config'

// Calls onItemRemoved with the id of every item removed from the collection
export const specificCollectionListener = (
	userId: string,
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person,
	onItemRemoved: (itemId: number) => void
) =>
	onChildRemoved(
		ref(database, `users/${userId}/collection/${collectionType}`),
		snapshot => {
			onItemRemoved(snapshot.val()?.id ?? Number(snapshot.key))
		}
	)
