import { RefObject, useCallback, useEffect, useRef, useState } from 'react'
import { getResultsByPage } from '@/handlers/getResultsByPage'
import { mergeUniqueById } from '@/handlers/mergeUniqueById'

// How close to the end of the container, in pixels, the next page is loaded
const LOAD_THRESHOLD = 80

// Loads the next page of a TMDB list when a scrollable container (vertical
// list or horizontal reel) is scrolled to its end
export const useInfiniteScroll = <T extends { id: number }>(
	containerRef: RefObject<HTMLElement>,
	initialItems: T[],
	initialHasMore: boolean,
	urlToFetch: string
) => {
	const [items, setItems] = useState<T[]>(initialItems)
	const [hasMore, setHasMore] = useState<boolean>(initialHasMore)
	const [isLoading, setIsLoading] = useState<boolean>(false)
	const pageRef = useRef<number>(1)
	const isLoadingRef = useRef<boolean>(false)
	// Responses for a list that has since been replaced are ignored
	const listVersionRef = useRef<number>(0)

	useEffect(() => {
		listVersionRef.current += 1
		pageRef.current = 1
		isLoadingRef.current = false
		setItems(initialItems)
		setHasMore(initialHasMore)
		setIsLoading(false)
	}, [initialItems, initialHasMore, urlToFetch])

	const loadMore = useCallback(() => {
		if (isLoadingRef.current) return

		const listVersion = listVersionRef.current
		const nextPage = pageRef.current + 1

		isLoadingRef.current = true
		setIsLoading(true)

		getResultsByPage(urlToFetch, nextPage)
			.then(data => {
				if (listVersion !== listVersionRef.current) return

				pageRef.current = nextPage
				setItems(prevItems =>
					mergeUniqueById(prevItems, data.items as unknown as T[])
				)
				setHasMore(data.isMoreDataAvailable)
			})
			.catch(() => {
				if (listVersion === listVersionRef.current) setHasMore(false)
			})
			.finally(() => {
				if (listVersion !== listVersionRef.current) return

				isLoadingRef.current = false
				setIsLoading(false)
			})
	}, [urlToFetch])

	useEffect(() => {
		const container = containerRef.current
		if (!container || !hasMore) return

		const handleScroll = () => {
			const isHorizontal = container.scrollWidth > container.clientWidth + 1
			const remaining = isHorizontal
				? container.scrollWidth -
				  container.scrollLeft -
				  container.clientWidth
				: container.scrollHeight -
				  container.scrollTop -
				  container.clientHeight

			if (remaining <= LOAD_THRESHOLD) loadMore()
		}

		container.addEventListener('scroll', handleScroll, { passive: true })

		return () => container.removeEventListener('scroll', handleScroll)
	}, [containerRef, hasMore, loadMore])

	return { isLoading, items }
}
