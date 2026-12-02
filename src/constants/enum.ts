import { getSearchUrl } from '@/constants/linksToFetch'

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

export type MediaCollectionType = UserCollections.movie | UserCollections.tv

export type ItemCollectionType = MediaCollectionType | UserCollections.person

export type SearchCollectionType = ItemCollectionType | UserCollections.basic

export interface ISortOption {
	label: string
	value: string
}

const sortDirections = (label: string, field: string): ISortOption[] => [
	{ label: `${label}: high to low`, value: `${field}.desc` },
	{ label: `${label}: low to high`, value: `${field}.asc` },
]

export const SORT_OPTIONS: Record<MediaCollectionType, ISortOption[]> = {
	[UserCollections.movie]: [
		...sortDirections('Popularity', 'popularity'),
		...sortDirections('Release date', 'primary_release_date'),
		...sortDirections('Revenue', 'revenue'),
		...sortDirections('Vote average', 'vote_average'),
		...sortDirections('Vote count', 'vote_count'),
	],
	[UserCollections.tv]: [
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

export type FilterSearchField =
	| 'with_people'
	| 'with_companies'
	| 'with_keywords'

const getFilterSearchUrl = (field: FilterSearchField) =>
	getSearchUrl(FilterFields[field].toLowerCase())

export const FilterUrlToSearchMap: Record<FilterSearchField, string> = {
	with_people: getFilterSearchUrl('with_people'),
	with_companies: getFilterSearchUrl('with_companies'),
	with_keywords: getFilterSearchUrl('with_keywords'),
}
