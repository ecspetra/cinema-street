import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react'
import { getResultsByPage } from '@/handlers/getResultsByPage'
import { useClickOutsideContainer } from '@/hooks/useClickOutsideContainer'
import { ERROR_MESSAGES } from '@/constants/errorMessages'
import { IItemCard } from '../../interfaces'

// Waits for a pause in typing before searching
const SEARCH_DELAY_MS = 500

type SearchHookProps = {
	urlToFetch: string
	onSearch?: (url: string) => void
	defaultUrlToFetch?: string
}

const useSearchLogic = ({
	urlToFetch,
	onSearch,
	defaultUrlToFetch,
}: SearchHookProps) => {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const [searchQuery, setSearchQuery] = useState<string>('')
	const [results, setResults] = useState<IItemCard[]>([])
	const [isMoreDataAvailable, setIsMoreDataAvailable] =
		useState<boolean>(false)
	const [isSearching, setIsSearching] = useState<boolean>(false)
	const [error, setError] = useState<string>('')
	const { isOpen, onOpenContainer, onCloseContainer } =
		useClickOutsideContainer(containerRef)
	const trimmedQuery = searchQuery.trim()
	const urlToFetchWithSearchQuery = urlToFetch.replace(
		'{searchQuery}',
		encodeURIComponent(trimmedQuery)
	)

	const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
		setSearchQuery(event.target.value)
		setError('')
	}

	const resetSearch = () => {
		onCloseContainer()
		setResults([])
		setSearchQuery('')
	}

	const cancelSearch = () => {
		resetSearch()
		if (defaultUrlToFetch) onSearch?.(defaultUrlToFetch)
	}

	const handleSearch = (event: FormEvent) => {
		event.preventDefault()

		if (!trimmedQuery) {
			setError(ERROR_MESSAGES.REQUIRED_FIELD)
			return
		}

		onSearch?.(urlToFetchWithSearchQuery)
		resetSearch()
	}

	useEffect(() => {
		if (!trimmedQuery) return

		// Aborting on cleanup means a slow, older response can never
		// overwrite the results of a newer query
		const abortController = new AbortController()

		onOpenContainer()
		setIsSearching(true)

		const timeoutId = setTimeout(() => {
			getResultsByPage(urlToFetchWithSearchQuery, 1, abortController.signal)
				.then(data => {
					setResults(data.items)
					setIsMoreDataAvailable(data.isMoreDataAvailable)
					setError('')
				})
				.catch(() => {
					if (!abortController.signal.aborted) {
						setError('Search is not available right now')
					}
				})
				.finally(() => {
					if (!abortController.signal.aborted) setIsSearching(false)
				})
		}, SEARCH_DELAY_MS)

		return () => {
			clearTimeout(timeoutId)
			abortController.abort()
		}
	}, [trimmedQuery, urlToFetchWithSearchQuery, onOpenContainer])

	return {
		containerRef,
		urlToFetchWithSearchQuery,
		isSearching,
		searchQuery,
		results,
		error,
		isMoreDataAvailable,
		isOpen: isOpen && !!trimmedQuery,
		handleInputChange,
		cancelSearch,
		resetSearch,
		handleSearch,
	}
}

export default useSearchLogic
