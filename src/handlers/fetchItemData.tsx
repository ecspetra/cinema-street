import { URL_TO_FETCH_ITEM_DATA } from '@/constants/linksToFetch'
import { UserCollections } from '@/constants/enum'

export const fetchItemData = async (
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person,
	itemId: number | string,
	queryParam: string = ''
): Promise<any> => {
	const urlToFetch = URL_TO_FETCH_ITEM_DATA.replace(
		'{collectionType}',
		collectionType
	)
		.replace('{itemId}', String(itemId))
		.replace('{queryParam}', queryParam)

	const response = await fetch(urlToFetch)

	if (!response.ok) throw new Error('Failed to fetch')

	return response.json()
}
