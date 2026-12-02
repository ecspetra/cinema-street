import { Dispatch, SetStateAction } from 'react'
import { ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { UserCollections, MediaCollectionType } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'
import { getItemReviewsPath } from '@/firebase/handlers/reviewAndReplyHandlers/reviewPaths'
import { itemListListener } from '@/firebase/handlers/reviewAndReplyHandlers/itemListListener'

export const movieOrTVShowReviewsListener = (
	reviewedItemId: number,
	reviewedItemCollectionType: MediaCollectionType,
	setItems: Dispatch<SetStateAction<IReviewItemCard[]>>
) =>
	itemListListener(
		ref(
			database,
			getItemReviewsPath({
				reviewedItemId,
				collectionType: UserCollections.reviews,
				reviewedItemCollectionType,
			})
		),
		setItems
	)
