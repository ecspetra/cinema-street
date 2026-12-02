import { useEffect, useState } from 'react'
import { movieOrTVShowRepliesListener } from '@/firebase/handlers/reviewAndReplyHandlers/movieOrTVShowRepliesListener'
import { UserCollections } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'

// Replies to one review, kept in sync with the database
const useReplyList = (
	reviewId: string,
	reviewedItemId: number | undefined,
	collectionType: UserCollections.movie | UserCollections.tv
) => {
	const [replies, setReplies] = useState<IReviewItemCard[]>([])

	useEffect(() => {
		setReplies([])
		if (reviewedItemId === undefined) return

		// The listener also delivers the replies that already exist
		return movieOrTVShowRepliesListener(
			reviewedItemId,
			reviewId,
			collectionType,
			setReplies
		)
	}, [reviewId, reviewedItemId, collectionType])

	// Oldest first, so a conversation reads from top to bottom
	return [...replies].sort((a, b) => a.created_at.localeCompare(b.created_at))
}

export default useReplyList
