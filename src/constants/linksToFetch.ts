const TMDB_API_URL = 'https://api.themoviedb.org/3'
export const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY

export const URL_TO_FETCH_ITEM_DATA = `${TMDB_API_URL}/{collectionType}/{itemId}{queryParam}?api_key=${API_KEY}`
export const URL_TO_FETCH_UPCOMING_MOVIE_LIST = `${TMDB_API_URL}/movie/upcoming?api_key=${API_KEY}&page={currentPage}`
export const URL_TO_FETCH_SIMILAR_LIST = `${TMDB_API_URL}/{collectionType}/{itemId}/similar?api_key=${API_KEY}&page={currentPage}`
export const URL_TO_FETCH_ALL_GENRES = `${TMDB_API_URL}/genre/{queryParam}/list?api_key=${API_KEY}`
export const URL_TO_FETCH_PERSON_LIST = `${TMDB_API_URL}/person/popular?api_key=${API_KEY}&page={currentPage}`
export const URL_TO_FETCH_MOVIES_WITH_PERSONS = `${TMDB_API_URL}/discover/{type}?api_key=${API_KEY}&with_people={personId}&page={currentPage}`
export const URL_TO_FETCH_COUNTRIES = `${TMDB_API_URL}/configuration/countries?api_key=${API_KEY}&language=en-US`
export const URL_TO_SEARCH = `${TMDB_API_URL}/search/{fieldName}?api_key=${API_KEY}&query={searchQuery}&page={currentPage}`
export const URL_TO_SEARCH_LIST_ITEMS = `${TMDB_API_URL}/discover/{type}?api_key=${API_KEY}&page={currentPage}&sort_by=popularity.desc`

export const getSearchUrl = (fieldName: string) =>
	URL_TO_SEARCH.replace('{fieldName}', fieldName)

export const getDiscoverUrl = (type: string) =>
	URL_TO_SEARCH_LIST_ITEMS.replace('{type}', type)
