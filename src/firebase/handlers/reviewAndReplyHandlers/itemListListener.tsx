import { Dispatch, SetStateAction } from 'react'
import {
	DatabaseReference,
	onChildAdded,
	onChildChanged,
	onChildRemoved,
} from 'firebase/database'
import { IReviewItemCard } from '../../../../interfaces'

// Keeps a list of reviews or replies in sync with a database location.
// onChildAdded also fires once for every existing child, so items already in
// the list are skipped.
export const itemListListener = (
	listRef: DatabaseReference,
	setItems: Dispatch<SetStateAction<IReviewItemCard[]>>,
	isListItem: (item: IReviewItemCard) => boolean = () => true
) => {
	const unsubscribeAdded = onChildAdded(listRef, snapshot => {
		const newItem: IReviewItemCard = snapshot.val()
		if (!newItem?.id || !isListItem(newItem)) return

		setItems(prevItems =>
			prevItems.some(item => item.id === newItem.id)
				? prevItems
				: [newItem, ...prevItems]
		)
	})

	const unsubscribeRemoved = onChildRemoved(listRef, snapshot => {
		const removedId = snapshot.val()?.id ?? snapshot.key
		setItems(prevItems => prevItems.filter(item => item.id !== removedId))
	})

	const unsubscribeChanged = onChildChanged(listRef, snapshot => {
		const updatedItem: IReviewItemCard = snapshot.val()
		setItems(prevItems =>
			prevItems.map(item =>
				item.id === updatedItem.id ? { ...item, ...updatedItem } : item
			)
		)
	})

	return () => {
		unsubscribeAdded()
		unsubscribeRemoved()
		unsubscribeChanged()
	}
}
