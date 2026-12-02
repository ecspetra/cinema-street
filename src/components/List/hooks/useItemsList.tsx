import { useCallback, useEffect, useRef, useState } from 'react'
import { useModal } from '@/context/ModalProvider'
import { getResultsByPage } from '@/handlers/getResultsByPage'
import { showErrorNotification } from '@/handlers/handleModals'
import { mergeUniqueById } from '@/handlers/mergeUniqueById'
import { IItemCard } from '../../../../interfaces'

const useItemsList = (
	initialItems: IItemCard[],
	initialHasMore: boolean,
	urlToFetch: string
) => {
	const { showModal } = useModal()
	const [items, setItems] = useState<IItemCard[]>(initialItems)
	const [hasMore, setHasMore] = useState<boolean>(initialHasMore)
	const [isLoading, setIsLoading] = useState<boolean>(false)
	const pageRef = useRef<number>(1)
	const sourceRef = useRef({ items: initialItems, url: urlToFetch })
	const requestIdRef = useRef<number>(0)

	const loadPage = useCallback(
		(page: number) => {
			const requestId = ++requestIdRef.current
			setIsLoading(true)

			getResultsByPage(urlToFetch, page)
				.then(data => {
					if (requestId !== requestIdRef.current) return

					pageRef.current = page
					setItems(prevItems =>
						page === 1
							? data.items
							: mergeUniqueById(prevItems, data.items)
					)
					setHasMore(data.isMoreDataAvailable)
				})
				.catch(() => {
					if (requestId !== requestIdRef.current) return

					showErrorNotification(showModal)
					if (page === 1) setItems([])
					setHasMore(false)
				})
				.finally(() => {
					if (requestId === requestIdRef.current) setIsLoading(false)
				})
		},
		[urlToFetch, showModal]
	)

	useEffect(() => {
		const source = sourceRef.current

		if (source.items !== initialItems) {
			sourceRef.current = { items: initialItems, url: urlToFetch }
			requestIdRef.current++
			pageRef.current = 1
			setItems(initialItems)
			setHasMore(initialHasMore)
			setIsLoading(false)
			return
		}

		if (source.url !== urlToFetch) {
			sourceRef.current = { ...source, url: urlToFetch }
			loadPage(1)
		}
	}, [initialItems, initialHasMore, urlToFetch, loadPage])

	const showMore = () => loadPage(pageRef.current + 1)

	return { items, hasMore, isLoading, showMore }
}

export default useItemsList
