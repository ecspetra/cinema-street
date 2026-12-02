import { fetchItemData } from '@/handlers/fetchItemData'
import { URL_TO_FETCH_MOVIES_WITH_PERSONS } from '@/constants/linksToFetch'
import { getResultsByPage } from '@/handlers/getResultsByPage'
import { UserCollections } from '@/constants/enum'
import {
	IFetchedResult,
	IItemCard,
	IPersonImage,
	IPersonInfo,
} from '../../interfaces'

export interface IPersonPageData {
	info: IPersonInfo
	images: IPersonImage[]
	movies: IFetchedResult<IItemCard>
	tvShows: IFetchedResult<IItemCard>
}

export const getUrlToFetchItemsWithPerson = (
	type: UserCollections.movie | UserCollections.tv,
	personId: string
) =>
	URL_TO_FETCH_MOVIES_WITH_PERSONS.replace('{type}', type).replace(
		'{personId}',
		personId
	)

export const getPersonPageData = async (
	personId: string
): Promise<IPersonPageData> => {
	const [info, images, movies, tvShows] = await Promise.all([
		fetchItemData(UserCollections.person, personId),
		fetchItemData(UserCollections.person, personId, '/images'),
		getResultsByPage(
			getUrlToFetchItemsWithPerson(UserCollections.movie, personId),
			1
		),
		getResultsByPage(
			getUrlToFetchItemsWithPerson(UserCollections.tv, personId),
			1
		),
	])

	return { info, images: images.profiles ?? [], movies, tvShows }
}
