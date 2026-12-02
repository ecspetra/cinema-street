import { ItemCollectionType } from '@/constants/enum'
import { onChildRemoved, ref } from 'firebase/database'
import { database } from '@/firebase/config'

export const specificCollectionListener = (
	userId: string,
	collectionType: ItemCollectionType,
	onItemRemoved: (itemId: number) => void
) =>
	onChildRemoved(
		ref(database, `users/${userId}/collection/${collectionType}`),
		snapshot => {
			onItemRemoved(snapshot.val()?.id ?? Number(snapshot.key))
		}
	)
