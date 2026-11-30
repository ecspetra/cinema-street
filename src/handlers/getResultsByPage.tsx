import { IFetchedResult, IItemCard, IUpcomingMovieItem } from '../../interfaces'
import { createItemCard } from '@/handlers/createItemCard'

export const getResultsByPage = async (
	url: string,
	page: number,
	signal: AbortSignal | undefined = undefined
): Promise<IFetchedResult<IItemCard>> => {
	const options = signal ? { signal } : {}

	const response = await fetch(
		url.replace('{currentPage}', page.toString()),
		options
	)

	if (!response.ok) {
		throw `Failed to fetch`
	}

	const result = await response.json()
	const resultCards = (await createItemCard(
		result.results ?? []
	)) as IItemCard[]
	// TMDB paginated responses include total_pages, so there is no need to
	// request the next page just to find out whether it exists. TMDB also
	// refuses pages above 500 even when total_pages is larger.
	const TMDB_MAX_PAGE = 500
	const totalPages =
		typeof result.total_pages === 'number'
			? Math.min(result.total_pages, TMDB_MAX_PAGE)
			: page

	return {
		items: resultCards,
		isMoreDataAvailable: page < totalPages,
	}
}
