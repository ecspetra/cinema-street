import { Dispatch, SetStateAction } from 'react'
import { ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { UserCollections } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'
import { getItemReviewsPath } from '@/firebase/handlers/reviewAndReplyHandlers/reviewPaths'
import { itemListListener } from '@/firebase/handlers/reviewAndReplyHandlers/itemListListener'

// Replies to one review
export const movieOrTVShowRepliesListener = (
	reviewedItemId: number,
	reviewId: string,
	reviewedItemCollectionType: UserCollections.movie | UserCollections.tv,
	setItems: Dispatch<SetStateAction<IReviewItemCard[]>>
) =>
	itemListListener(
		ref(
			database,
			getItemReviewsPath({
				reviewedItemId,
				collectionType: UserCollections.replies,
				reviewedItemCollectionType,
			})
		),
		setItems,
		reply => reply.reviewId === reviewId
	)
