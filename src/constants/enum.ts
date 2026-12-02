import { URL_TO_SEARCH } from '@/constants/linksToFetch'

export interface ISortOption {
	label: string
	value: string
}

const sortDirections = (label: string, field: string): ISortOption[] => [
	{ label: `${label}: high to low`, value: `${field}.desc` },
	{ label: `${label}: low to high`, value: `${field}.asc` },
]

// TMDB accepts different sort fields for movies and TV shows
export const SORT_OPTIONS: Record<'movie' | 'tv', ISortOption[]> = {
	movie: [
		...sortDirections('Popularity', 'popularity'),
		...sortDirections('Release date', 'primary_release_date'),
		...sortDirections('Revenue', 'revenue'),
		...sortDirections('Vote average', 'vote_average'),
		...sortDirections('Vote count', 'vote_count'),
	],
	tv: [
		...sortDirections('Popularity', 'popularity'),
		...sortDirections('First air date', 'first_air_date'),
		...sortDirections('Vote average', 'vote_average'),
		...sortDirections('Vote count', 'vote_count'),
	],
}

export enum FilterFields {
	primary_release_year = 'Year',
	first_air_date_year = 'First air date',
	'vote_average.lte' = 'Vote average',
	with_people = 'Person',
	with_companies = 'Company',
	with_genres = 'Genres',
	with_origin_country = 'Country',
	with_keywords = 'Keyword',
}

// Filter fields that pick their values through a search box
export type FilterSearchField = 'with_people' | 'with_companies' | 'with_keywords'

const getSearchUrl = (field: FilterSearchField) =>
	URL_TO_SEARCH.replace('{fieldName}', FilterFields[field].toLowerCase())

export const FilterUrlToSearchMap: Record<FilterSearchField, string> = {
	with_people: getSearchUrl('with_people'),
	with_companies: getSearchUrl('with_companies'),
	with_keywords: getSearchUrl('with_keywords'),
}

export enum UserCollections {
	movie = 'movie',
	tv = 'tv',
	person = 'person',
	reviews = 'reviews',
	replies = 'replies',
	marks = 'marks',
	users = 'users',
	basic = 'basic',
	friends = 'friends',
}
