import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthProvider'
import { getCollectionItemsList } from '@/firebase/handlers/userCollectionHandlers/getCollectionItemsList'
import { specificCollectionListener } from '@/firebase/handlers/userCollectionHandlers/specificCollectionListener'
import { SPECIFIC_COLLECTION_PAGE_SIZE } from '@/handlers/getSpecificCollectionPage'
import { mergeUniqueById } from '@/handlers/mergeUniqueById'
import { UserCollections } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

// One kind of item from the signed-in user's collection, page by page
const useSpecificCollectionItemsList = (
	initialItems: IItemCard[],
	initialHasMore: boolean,
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
) => {
	const { userId } = useAuth()
	const [items, setItems] = useState<IItemCard[]>(initialItems)
	const [hasMore, setHasMore] = useState<boolean>(initialHasMore)
	const [isLoading, setIsLoading] = useState<boolean>(false)
	const lastItemId = items[items.length - 1]?.id

	useEffect(() => {
		setItems(initialItems)
		setHasMore(initialHasMore)
	}, [initialItems, initialHasMore])

	// Cards removed with their collection button leave the list
	useEffect(() => {
		if (!userId) return

		return specificCollectionListener(userId, collectionType, removedId =>
			setItems(prevItems => prevItems.filter(item => item.id !== removedId))
		)
	}, [userId, collectionType])

	const showMore = useCallback(() => {
		setIsLoading(true)

		getCollectionItemsList(
			userId,
			collectionType,
			SPECIFIC_COLLECTION_PAGE_SIZE,
			lastItemId !== undefined ? String(lastItemId) : undefined
		)
			.then(result => {
				setItems(prevItems =>
					mergeUniqueById(prevItems, result.items as IItemCard[])
				)
				setHasMore(result.isMoreDataAvailable)
			})
			.catch(() => setHasMore(false))
			.finally(() => setIsLoading(false))
	}, [userId, collectionType, lastItemId])

	// Every shown card was removed but the collection has more
	useEffect(() => {
		if (!items.length && hasMore && !isLoading) showMore()
	}, [items.length, hasMore, isLoading, showMore])

	return { items, hasMore, isLoading, showMore }
}

export default useSpecificCollectionItemsList
