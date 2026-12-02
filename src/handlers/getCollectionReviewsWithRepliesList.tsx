import { fetchItemData } from '@/handlers/fetchItemData'
import { IReviewItemCard } from '../../interfaces'
import { UserCollections } from '@/constants/enum'
import { getReviewFromAnotherUserCollection } from '@/firebase/handlers/reviewAndReplyHandlers/getReviewFromAnotherUserCollection'

type MovieOrTVShowType = UserCollections.movie | UserCollections.tv

const fetchTMDBReview = async (
	reviewedItemId: number,
	reviewId: string,
	collectionType: MovieOrTVShowType
): Promise<IReviewItemCard | null> => {
	try {
		const result = await fetchItemData(
			collectionType,
			reviewedItemId,
			'/reviews'
		)
		const review = (result.results ?? []).find(
			(item: IReviewItemCard) => item.id === reviewId
		)

		return review
			? {
					...review,
					reviewedItemId,
					reviewedItemCollectionType: collectionType,
			  }
			: null
	} catch {
		// One unavailable movie should not break the whole collection
		return null
	}
}

// Reviews written by other people (or taken from TMDB) that the collection
// owner has replied to. Each review is listed once, however many replies it has.
export const getCollectionReviewsWithRepliesList = async (
	collectionOwnerId: string,
	collectionReplies: IReviewItemCard[]
): Promise<IReviewItemCard[]> => {
	const repliedReviews = new Map<string, IReviewItemCard>()

	collectionReplies.forEach(reply => {
		const isReplyToOwnReview = reply.reviewAuthorId === collectionOwnerId
		const hasReview =
			reply.reviewedItemId !== undefined &&
			reply.reviewId !== undefined &&
			reply.reviewedItemCollectionType !== undefined

		if (hasReview && !isReplyToOwnReview && !repliedReviews.has(reply.reviewId!)) {
			repliedReviews.set(reply.reviewId!, reply)
		}
	})

	const reviews = await Promise.all(
		Array.from(repliedReviews.values()).map(reply =>
			reply.reviewAuthorId
				? getReviewFromAnotherUserCollection(
						reply.reviewAuthorId,
						reply.reviewId!,
						reply.reviewedItemCollectionType!
				  )
				: fetchTMDBReview(
						reply.reviewedItemId!,
						reply.reviewId!,
						reply.reviewedItemCollectionType!
				  )
		)
	)

	return reviews.filter((review): review is IReviewItemCard => !!review)
}
