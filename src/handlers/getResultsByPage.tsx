import { IFetchedResult, IItemCard } from '../../interfaces'
import { createItemCard } from '@/handlers/createItemCard'

// TMDB refuses pages above 500 even when total_pages is larger
const TMDB_MAX_PAGE = 500

export const getResultsByPage = async (
	url: string,
	page: number,
	signal?: AbortSignal
): Promise<IFetchedResult<IItemCard>> => {
	const response = await fetch(url.replace('{currentPage}', String(page)), {
		signal,
	})

	if (!response.ok) throw new Error('Failed to fetch')

	const result = await response.json()
	const items = await createItemCard(result.results ?? [])
	const totalPages =
		typeof result.total_pages === 'number'
			? Math.min(result.total_pages, TMDB_MAX_PAGE)
			: page

	return { items, isMoreDataAvailable: page < totalPages }
}
