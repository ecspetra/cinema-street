import { useEffect, RefObject, useRef, useState } from 'react'
import { getResultsByPage } from '@/handlers/getResultsByPage'
import { IItemCard } from '../../interfaces'

export const useInfiniteScroll = (
	containerRef: RefObject<HTMLElement>,
	itemsList: IItemCard[],
	isMoreDataAvailable: boolean,
	urlToFetch: string
) => {
	const [isLoading, setIsLoading] = useState<boolean>(false)
	const [isMoreItemsAvailable, setIsMoreItemsAvailable] =
		useState<boolean>(isMoreDataAvailable)
	const [currentPage, setCurrentPage] = useState<number>(1)
	const [items, setItems] = useState<IItemCard[]>([])

	const getMoreItems = async () => {
		getResultsByPage(urlToFetch, currentPage)
			.then(data => {
				setItems(prevState => [...prevState, ...data.items])
				setIsMoreItemsAvailable(data.isMoreDataAvailable)
			})
			.catch(() => {
				setIsMoreItemsAvailable(false)
			})
			.finally(() => {
				setIsLoading(false)
			})
	}

	useEffect(() => {
		if (currentPage > 1) getMoreItems()
	}, [currentPage])

	useEffect(() => {
		setItems([...itemsList])
	}, [itemsList])

	useEffect(() => {
		setIsMoreItemsAvailable(isMoreDataAvailable)
	}, [isMoreDataAvailable])

	const previousUrlRef = useRef<string>(urlToFetch)

	useEffect(() => {
		// Only reset when the URL actually changes; on mount this used to
		// override isMoreDataAvailable with true and request a page that may
		// not exist.
		if (previousUrlRef.current === urlToFetch) return

		previousUrlRef.current = urlToFetch
		setCurrentPage(1)
		setIsMoreItemsAvailable(isMoreDataAvailable)
	}, [urlToFetch])

	useEffect(() => {
		const itemsContainer = containerRef.current

		const handleScroll = () => {
			if (
				itemsContainer &&
				// Fractional scroll positions (zoom, HiDPI) rarely hit the
				// bottom exactly, so allow a small threshold.
				itemsContainer.scrollHeight -
					itemsContainer.scrollTop -
					itemsContainer.clientHeight <=
					2 &&
				!isLoading &&
				isMoreItemsAvailable
			) {
				setIsLoading(true)
				setCurrentPage(prevPage => prevPage + 1)
			}
		}

		if (itemsContainer) {
			itemsContainer.addEventListener('scroll', handleScroll)
		}

		return () => {
			if (itemsContainer) {
				itemsContainer.removeEventListener('scroll', handleScroll)
			}
		}
	}, [containerRef, isMoreItemsAvailable, isLoading])

	return {
		isLoading,
		items,
	}
}
