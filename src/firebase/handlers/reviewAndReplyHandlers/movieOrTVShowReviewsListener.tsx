import { Dispatch, SetStateAction } from 'react'
import { ref } from 'firebase/database'
import { database } from '@/firebase/config'
import { UserCollections } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'
import { getItemReviewsPath } from '@/firebase/handlers/reviewAndReplyHandlers/reviewPaths'
import { itemListListener } from '@/firebase/handlers/reviewAndReplyHandlers/itemListListener'

// Reviews written on the site for one movie or TV show
export const movieOrTVShowReviewsListener = (
	reviewedItemId: number,
	reviewedItemCollectionType: UserCollections.movie | UserCollections.tv,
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
