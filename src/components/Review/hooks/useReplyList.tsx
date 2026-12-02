import { useEffect, useState } from 'react'
import { movieOrTVShowRepliesListener } from '@/firebase/handlers/reviewAndReplyHandlers/movieOrTVShowRepliesListener'
import { MediaCollectionType } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'

const useReplyList = (
	reviewId: string,
	reviewedItemId: number | undefined,
	collectionType: MediaCollectionType
) => {
	const [replies, setReplies] = useState<IReviewItemCard[]>([])

	useEffect(() => {
		setReplies([])
		if (reviewedItemId === undefined) return

		return movieOrTVShowRepliesListener(
			reviewedItemId,
			reviewId,
			collectionType,
			setReplies
		)
	}, [reviewId, reviewedItemId, collectionType])

	return [...replies].sort((a, b) => a.created_at.localeCompare(b.created_at))
}

export default useReplyList
