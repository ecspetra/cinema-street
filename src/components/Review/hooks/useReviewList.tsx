import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthProvider'
import { movieOrTVShowReviewsListener } from '@/firebase/handlers/reviewAndReplyHandlers/movieOrTVShowReviewsListener'
import { collectionRepliesListener } from '@/firebase/handlers/userCollectionHandlers/collectionRepliesListener'
import { collectionReviewsListener } from '@/firebase/handlers/userCollectionHandlers/collectionReviewsListener'
import { UserCollections } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'

type ListSource =
	| {
			isCollectionList: false
			reviewedItemId?: number
			collectionType?: UserCollections.movie | UserCollections.tv
	  }
	| { isCollectionList: true; collectionOwnerId?: string }

// Reviews of a movie or TV show, or of a user's collection, kept in sync with
// the database. Reviews written on the site come before those from TMDB.
const useReviewList = (reviews: IReviewItemCard[], source: ListSource) => {
	const { userId } = useAuth()
	const [items, setItems] = useState<IReviewItemCard[]>(reviews)
	const reviewedItemId = source.isCollectionList ? undefined : source.reviewedItemId
	const collectionType = source.isCollectionList ? undefined : source.collectionType
	const collectionOwnerId = source.isCollectionList
		? source.collectionOwnerId || userId
		: undefined

	useEffect(() => {
		setItems([
			...reviews.filter(item => item.authorId),
			...reviews.filter(item => !item.authorId),
		])
	}, [reviews])

	useEffect(() => {
		if (reviewedItemId === undefined || !collectionType) return

		return movieOrTVShowReviewsListener(reviewedItemId, collectionType, setItems)
	}, [reviewedItemId, collectionType])

	useEffect(() => {
		if (!collectionOwnerId) return

		const unsubscribeReviews = collectionReviewsListener(
			collectionOwnerId,
			setItems
		)
		const unsubscribeReplies = collectionRepliesListener(
			collectionOwnerId,
			setItems
		)

		return () => {
			unsubscribeReviews()
			unsubscribeReplies()
		}
	}, [collectionOwnerId])

	return items.filter(item => item.id !== undefined)
}

export default useReviewList
