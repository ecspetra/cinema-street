import { getResultsByPage } from '@/handlers/getResultsByPage'
import {
	URL_TO_FETCH_UPCOMING_MOVIE_LIST,
	URL_TO_SEARCH_LIST_ITEMS,
} from '@/constants/linksToFetch'
import {
	IFetchedResult,
	IItemCard,
	IUpcomingMovieItem,
} from '../../interfaces'
import { UserCollections } from '@/constants/enum'

export interface IHomePageData {
	defaultMovies: IFetchedResult<IItemCard>
	upcomingMovies: IFetchedResult<IUpcomingMovieItem>
}

export const getHomePageData = async (): Promise<IHomePageData> => {
	const [defaultMovies, upcomingMovies] = await Promise.all([
		getResultsByPage(
			URL_TO_SEARCH_LIST_ITEMS.replace('{type}', UserCollections.movie),
			1
		),
		getResultsByPage(URL_TO_FETCH_UPCOMING_MOVIE_LIST, 1),
	])

	return { defaultMovies, upcomingMovies }
}
