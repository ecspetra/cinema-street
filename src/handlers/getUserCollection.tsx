import { getCollectionReviewsWithRepliesList } from '@/handlers/getCollectionReviewsWithRepliesList'
import {
	IGeneralCollection,
	IItemCard,
	IMark,
	IReviewItemCard,
} from '../../interfaces'
import { UserCollections } from '@/constants/enum'
import { getCollectionItemsList } from '@/firebase/handlers/userCollectionHandlers/getCollectionItemsList'
import { getReviewsOrRepliesFromUserCollection } from '@/firebase/handlers/userCollectionHandlers/getReviewsOrRepliesFromUserCollection'

// Number of items of each kind shown on the collection overview
const PREVIEW_LENGTH = 5

export const getUserCollection = async (
	collectionOwnerId: string
): Promise<IGeneralCollection> => {
	const [
		collectionMovies,
		collectionTVShows,
		collectionPersons,
		collectionMarks,
		collectionReviews,
		collectionReplies,
	] = await Promise.all([
		getCollectionItemsList(
			collectionOwnerId,
			UserCollections.movie,
			PREVIEW_LENGTH
		),
		getCollectionItemsList(
			collectionOwnerId,
			UserCollections.tv,
			PREVIEW_LENGTH
		),
		getCollectionItemsList(
			collectionOwnerId,
			UserCollections.person,
			PREVIEW_LENGTH
		),
		getCollectionItemsList(collectionOwnerId, UserCollections.marks, null),
		getReviewsOrRepliesFromUserCollection(
			collectionOwnerId,
			UserCollections.reviews
		),
		getReviewsOrRepliesFromUserCollection(
			collectionOwnerId,
			UserCollections.replies
		),
	])

	// Reviews by other people that the owner has replied to
	const reviewsWithUserReplies = await getCollectionReviewsWithRepliesList(
		collectionOwnerId,
		collectionReplies
	)

	return {
		collectionMovies: collectionMovies.items as IItemCard[],
		collectionTVShows: collectionTVShows.items as IItemCard[],
		collectionPersons: collectionPersons.items as IItemCard[],
		collectionMarks: collectionMarks.items as IMark[],
		allCollectionReviews: [
			...collectionReviews.filter(
				item => item.reviewedItemId !== undefined && item.id !== undefined
			),
			...reviewsWithUserReplies,
		] as IReviewItemCard[],
	}
}
