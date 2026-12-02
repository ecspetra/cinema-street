import { URL_TO_FETCH_ALL_GENRES } from '@/constants/linksToFetch'
import { ITag } from '../../interfaces'
import { UserCollections } from '@/constants/enum'

type GenresType = UserCollections.movie | UserCollections.tv | 'all'

const genresRequests = new Map<GenresType, Promise<ITag[]>>()

const fetchGenres = async (
	type: UserCollections.movie | UserCollections.tv
): Promise<ITag[]> => {
	const response = await fetch(
		URL_TO_FETCH_ALL_GENRES.replace('{queryParam}', type)
	)

	if (!response.ok) throw new Error('Failed to fetch genres')

	const result = await response.json()
	return result.genres ?? []
}

const fetchGenresByType = async (type: GenresType): Promise<ITag[]> => {
	if (type !== 'all') return fetchGenres(type)

	const [movieGenres, tvGenres] = await Promise.all([
		getAllGenres(UserCollections.movie),
		getAllGenres(UserCollections.tv),
	])
	const movieGenreIds = new Set(movieGenres.map(genre => genre.id))

	return [
		...movieGenres,
		...tvGenres.filter(genre => !movieGenreIds.has(genre.id)),
	]
}

// Genres are requested for every list of cards, so each list is fetched once
// and shared
export const getAllGenres = (type: GenresType): Promise<ITag[]> => {
	let request = genresRequests.get(type)

	if (!request) {
		request = fetchGenresByType(type).catch(error => {
			genresRequests.delete(type)
			throw error
		})
		genresRequests.set(type, request)
	}

	return request
}
