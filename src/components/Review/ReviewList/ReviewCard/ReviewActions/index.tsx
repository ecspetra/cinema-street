import { FC, useEffect, useState } from 'react'
import ReviewActionButton from '@/components/Review/ReviewList/ReviewCard/ReviewActions/ReviewActionButton'
import { useAuth } from '@/context/AuthProvider'
import { useModal } from '@/context/ModalProvider'
import { openLoginModal, showErrorNotification } from '@/handlers/handleModals'
import { reviewOrReplyReactionsListener } from '@/firebase/handlers/reactionHandlers/reviewOrReplyReactionsListener'
import { createNewReviewOrReplyReaction } from '@/firebase/handlers/reactionHandlers/createNewReviewOrReplyReaction'
import { removeReviewOrReplyReaction } from '@/firebase/handlers/reactionHandlers/removeReviewOrReplyReaction'
import {
	IReactionTarget,
	ReactionType,
} from '@/firebase/handlers/reactionHandlers/reactionPaths'
import { IAllReactions } from '../../../../../../interfaces'

type PropsType = IReactionTarget & {
	onReply: () => void
}

// Likes, dislikes and the reply button of a review or reply
const ReviewActions: FC<PropsType> = ({
	reviewId,
	reviewedItemId,
	collectionType,
	reviewedItemCollectionType,
	onReply,
}) => {
	const { userId } = useAuth()
	const { showModal } = useModal()
	const [reactions, setReactions] = useState<IAllReactions>({
		likes: [],
		dislikes: [],
	})
	const isLiked = reactions.likes.some(item => item.key === userId)
	const isDisliked = reactions.dislikes.some(item => item.key === userId)

	useEffect(
		() =>
			reviewOrReplyReactionsListener(
				{ reviewId, reviewedItemId, collectionType, reviewedItemCollectionType },
				setReactions
			),
		[reviewId, reviewedItemId, collectionType, reviewedItemCollectionType]
	)

	const handleReaction = async (reactionType: ReactionType) => {
		if (!userId) {
			openLoginModal(showModal)
			return
		}

		const isActive = reactionType === 'like' ? isLiked : isDisliked
		const itemConfig = {
			reviewId,
			reviewedItemId,
			collectionType,
			reviewedItemCollectionType,
			reactionType,
		}

		try {
			// A second click on the same reaction takes it back
			if (isActive) {
				await removeReviewOrReplyReaction(userId, itemConfig)
			} else {
				await createNewReviewOrReplyReaction(userId, itemConfig)
			}
		} catch {
			showErrorNotification(showModal)
		}
	}

	return (
		<span className='flex flex-wrap items-center gap-2'>
			<ReviewActionButton
				title='Like'
				action='like'
				onClick={() => handleReaction('like')}
				counter={reactions.likes.length}
				isCurrentUserReaction={isLiked}
			/>
			<ReviewActionButton
				title='Dislike'
				action='dislike'
				onClick={() => handleReaction('dislike')}
				counter={reactions.dislikes.length}
				isCurrentUserReaction={isDisliked}
			/>
			<ReviewActionButton title='Reply' action='reply' onClick={onReply} />
		</span>
	)
}

export default ReviewActions
