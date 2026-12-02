import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthProvider'
import { getCollectionItemsList } from '@/firebase/handlers/userCollectionHandlers/getCollectionItemsList'
import { specificCollectionListener } from '@/firebase/handlers/userCollectionHandlers/specificCollectionListener'
import { SPECIFIC_COLLECTION_PAGE_SIZE } from '@/handlers/getSpecificCollectionPage'
import { mergeUniqueById } from '@/handlers/mergeUniqueById'
import { ItemCollectionType } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

const useSpecificCollectionItemsList = (
	initialItems: IItemCard[],
	initialHasMore: boolean,
	collectionType: ItemCollectionType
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

	useEffect(() => {
		if (!userId) return

		return specificCollectionListener(userId, collectionType, removedId =>
			setItems(prevItems =>
				prevItems.filter(item => item.id !== removedId)
			)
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

	useEffect(() => {
		if (!items.length && hasMore && !isLoading) showMore()
	}, [items.length, hasMore, isLoading, showMore])

	return { items, hasMore, isLoading, showMore }
}

export default useSpecificCollectionItemsList
