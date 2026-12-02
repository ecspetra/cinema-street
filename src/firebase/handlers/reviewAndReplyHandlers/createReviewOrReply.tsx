import { IReviewItemCard } from '../../../../interfaces'
import { ref, update } from 'firebase/database'
import { database } from '@/firebase/config'
import {
	getItemReviewsPath,
	getUserReviewsPath,
	IReviewLocation,
} from '@/firebase/handlers/reviewAndReplyHandlers/reviewPaths'

export const createReviewOrReply = async (
	userId: string,
	itemConfig: IReviewLocation & { newItem: IReviewItemCard }
) => {
	const { newItem, ...location } = itemConfig

	await update(ref(database), {
		[`${getUserReviewsPath(userId, location)}/${newItem.id}`]: newItem,
		[`${getItemReviewsPath(location)}/${newItem.id}`]: newItem,
	})
}
