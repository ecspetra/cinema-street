import { fetchItemData } from '@/handlers/fetchItemData'
import { UserCollections } from '@/constants/enum'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'

export interface IBreadcrumb {
	label: string
	href: string
}

const capitalizeFirstLetter = (text: string) =>
	text.charAt(0).toUpperCase() + text.slice(1)

const getSegmentLabel = async (
	segment: string,
	previousSegment: string | undefined
): Promise<string | null> => {
	// Movie, TV show and person pages: the segment is a TMDB id
	if (/^\d+$/.test(segment)) {
		const item = await fetchItemData(
			previousSegment as
				| UserCollections.movie
				| UserCollections.tv
				| UserCollections.person,
			segment
		)
		const name = item.title ?? item.name

		return name ? capitalizeFirstLetter(name) : null
	}

	if (previousSegment === 'profile') {
		const user = await getUserProfileInfo(segment)
		return user?.info?.displayName ?? null
	}

	// There is no page listing all profiles
	if (segment === 'profile') return null

	if (segment === UserCollections.tv) return 'TV shows'

	return capitalizeFirstLetter(segment)
}

// Builds breadcrumbs from a path such as /movie/123?uid=abc
export const getBreadcrumbsList = async (
	asPath: string
): Promise<IBreadcrumb[]> => {
	const [path, query = ''] = asPath.split('#')[0].split('?')
	const segments = path.split('/').filter(Boolean)
	// Collection pages belong to a user, so their links keep the user id
	const uid = new URLSearchParams(query).get('uid')
	const search = uid ? `?uid=${encodeURIComponent(uid)}` : ''

	const labels = await Promise.all(
		segments.map((segment, idx) =>
			getSegmentLabel(decodeURIComponent(segment), segments[idx - 1]).catch(
				() => null
			)
		)
	)

	const breadcrumbs: IBreadcrumb[] = [{ label: 'Home', href: '/' }]

	segments.forEach((_, idx) => {
		const label = labels[idx]
		if (!label) return

		breadcrumbs.push({
			label,
			href: `/${segments.slice(0, idx + 1).join('/')}${search}`,
		})
	})

	return breadcrumbs
}
