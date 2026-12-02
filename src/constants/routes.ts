import { getCollectionLink } from '@/constants/paths'

export interface IRoute {
	name: string
	href: string
}

export const createRoutes = (userId?: string): IRoute[] => [
	{ name: 'Library', href: getCollectionLink(userId) },
	{ name: 'Persons', href: '/person' },
	{ name: 'Movies', href: '/movie' },
	{ name: 'TV shows', href: '/tv' },
]
