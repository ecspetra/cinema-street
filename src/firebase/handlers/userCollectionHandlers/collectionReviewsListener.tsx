import { Dispatch, SetStateAction } from 'react'
import { onChildChanged, onChildRemoved, ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { UserCollections } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'

// Removes and updates reviews on a collection page as their author edits them
export const collectionReviewsListener = (
	collectionOwnerId: string,
	setItems: Dispatch<SetStateAction<IReviewItemCard[]>>
) => {
	const unsubscribes = [UserCollections.movie, UserCollections.tv].flatMap(
		type => {
			const reviewsRef = ref(
				database,
				`users/${collectionOwnerId}/collection/reviews/${type}`
			)

			return [
				onChildRemoved(reviewsRef, snapshot => {
					const removedId = snapshot.val()?.id
					setItems(prevItems =>
						prevItems.filter(item => item.id !== removedId)
					)
				}),
				onChildChanged(reviewsRef, snapshot => {
					const updatedItem: IReviewItemCard = snapshot.val()
					setItems(prevItems =>
						prevItems.map(item =>
							item.id === updatedItem.id
								? { ...item, ...updatedItem }
								: item
						)
					)
				}),
			]
		}
	)

	return () => unsubscribes.forEach(unsubscribe => unsubscribe())
}
