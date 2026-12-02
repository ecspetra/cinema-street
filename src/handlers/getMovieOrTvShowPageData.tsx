import { URL_TO_FETCH_SIMILAR_LIST } from '@/constants/linksToFetch'
import { fetchItemData } from '@/handlers/fetchItemData'
import { getResultsByPage } from '@/handlers/getResultsByPage'
import { UserCollections } from '@/constants/enum'
import {
	IItemCard,
	IMovieOrTVShowData,
	IReviewItemCard,
	IVideoData,
} from '../../interfaces'
import { createItemCard } from '@/handlers/createItemCard'
import { getMovieOrTVShowReviewListFromStorage } from '@/firebase/handlers/reviewAndReplyHandlers/getMovieOrTVShowReviewListFromStorage'

type MovieOrTVShowType = UserCollections.movie | UserCollections.tv

export const getUrlToFetchSimilarItems = (
	itemId: string,
	collectionType: MovieOrTVShowType
) =>
	URL_TO_FETCH_SIMILAR_LIST.replace('{itemId}', itemId).replace(
		'{collectionType}',
		collectionType
	)

// First YouTube trailer or teaser, if the item has one
export const getTrailerKey = (videos: IVideoData[]) =>
	videos.find(
		item =>
			(item.type === 'Teaser' || item.type === 'Trailer') &&
			item.site === 'YouTube'
	)?.key ?? ''

// TMDB lists a crew member once per job; show each person once
const mergeCrewJobs = (crew: IItemCard[]) => {
	const crewById = new Map<number, IItemCard>()

	crew.forEach(person => {
		const existing = crewById.get(person.id)

		if (existing) {
			existing.job = [existing.job, person.job].filter(Boolean).join(', ')
		} else {
			crewById.set(person.id, { ...person })
		}
	})

	return Array.from(crewById.values())
}

export const getMovieOrTvShowPageData = async (
	itemId: string,
	collectionType: MovieOrTVShowType
): Promise<IMovieOrTVShowData> => {
	const [
		basicInfo,
		credits,
		images,
		reviews,
		video,
		reviewListFromStorage,
		similarItemsList,
	] = await Promise.all([
		fetchItemData(collectionType, itemId),
		fetchItemData(collectionType, itemId, '/credits'),
		fetchItemData(collectionType, itemId, '/images'),
		fetchItemData(collectionType, itemId, '/reviews'),
		fetchItemData(collectionType, itemId, '/videos'),
		getMovieOrTVShowReviewListFromStorage(
			itemId,
			UserCollections.reviews,
			collectionType
		),
		getResultsByPage(getUrlToFetchSimilarItems(itemId, collectionType), 1),
	])

	const [cast, crew] = await Promise.all([
		createItemCard(credits.cast ?? []),
		createItemCard(mergeCrewJobs(credits.crew ?? [])),
	])

	return {
		basicInfo,
		credits: { cast, crew },
		images: images.backdrops ?? [],
		video: video.results ?? [],
		reviewsFromAPIAndStorage: [
			...(reviews.results ?? []),
			...(reviewListFromStorage as IReviewItemCard[]),
		],
		similarItemsList,
	}
}
