import { ref, update } from 'firebase/database'
import { database } from '@/firebase/config'
import {
	getItemReviewsPath,
	getUserReviewsPath,
	IReviewLocation,
} from '@/firebase/handlers/reviewAndReplyHandlers/reviewPaths'

export const updateReviewOrReply = async (
	userId: string,
	itemConfig: IReviewLocation & { itemId: string; content: string }
) => {
	const { itemId, content, ...location } = itemConfig

	await update(ref(database), {
		[`${getUserReviewsPath(userId, location)}/${itemId}/content`]: content,
		[`${getItemReviewsPath(location)}/${itemId}/content`]: content,
	})
}
