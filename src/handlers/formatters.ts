import moment from 'moment'

export const formatDate = (date?: string | null, format = 'D MMM YYYY') =>
	date ? moment(date).format(format) : ''

export const formatYear = (date?: string | null) => formatDate(date, 'YYYY')

export const joinNames = (
	items: { name?: string }[] | undefined,
	separator = ', ',
	limit?: number
) =>
	(items ?? [])
		.slice(0, limit)
		.map(item => item.name)
		.filter(Boolean)
		.join(separator)

export const formatGenres = (genres?: { name?: string }[], limit?: number) =>
	joinNames(genres, ' / ', limit)

export const formatRuntime = (minutes?: number) =>
	minutes ? `${Math.floor(minutes / 60)}h ${minutes % 60}min` : ''
