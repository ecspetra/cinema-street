import { Dispatch, SetStateAction } from 'react'
import { DataSnapshot, get, onChildRemoved, ref } from 'firebase/database'
import { UserCollections } from '@/constants/enum'
import { database } from '@/firebase/config'
import { IReviewItemCard } from '../../../../interfaces'

// A collection lists reviews by other people that its owner has replied to.
// When the owner's last reply to such a review is removed, the review is
// removed from the list too.
export const collectionRepliesListener = (
	collectionOwnerId: string,
	setItems: Dispatch<SetStateAction<IReviewItemCard[]>>
) => {
	const collectionPath = `users/${collectionOwnerId}/collection`

	const onReplyRemoved = async (snapshot: DataSnapshot) => {
		const removedReply: IReviewItemCard = snapshot.val()
		const type =
			removedReply.reviewedItemCollectionType === UserCollections.movie
				? UserCollections.movie
				: UserCollections.tv
		const [repliesSnapshot, reviewsSnapshot] = await Promise.all([
			get(ref(database, `${collectionPath}/replies/${type}`)),
			get(ref(database, `${collectionPath}/reviews/${type}`)),
		])
		const replies: IReviewItemCard[] = Object.values(
			repliesSnapshot.val() ?? {}
		)
		const reviews: IReviewItemCard[] = Object.values(
			reviewsSnapshot.val() ?? {}
		)
		// The owner's own reviews stay in the list whatever happens to replies
		const isOwnerReview = reviews.some(
			item => item.id === removedReply.reviewId
		)
		const isLastReplyInReview = !replies.some(
			item => item.reviewId === removedReply.reviewId
		)

		if (isLastReplyInReview && !isOwnerReview) {
			setItems(prevItems =>
				prevItems.filter(item => item.id !== removedReply.reviewId)
			)
		}
	}

	const unsubscribes = [UserCollections.movie, UserCollections.tv].map(type =>
		onChildRemoved(
			ref(database, `${collectionPath}/replies/${type}`),
			onReplyRemoved
		)
	)

	return () => unsubscribes.forEach(unsubscribe => unsubscribe())
}
