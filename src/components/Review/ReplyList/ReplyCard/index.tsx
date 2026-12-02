import { FC, useRef, useState } from 'react'
import { CSSTransition } from 'react-transition-group'
import CardAuthor from '@/components/Review/CardAuthor'
import CardMenu from '@/components/Review/CardMenu'
import ReviewText from '@/components/Review/ReviewText'
import ReviewActions from '@/components/Review/ReviewList/ReviewCard/ReviewActions'
import EditReviewForm from '@/components/Review/Form/EditReviewForm'
import useAuthorInfo from '@/components/Review/hooks/useAuthorInfo'
import useRemovableCard from '@/components/Review/hooks/useRemovableCard'
import { FADE_MS, FADE_TRANSITION } from '@/constants/transitions'
import { useAuth } from '@/context/AuthProvider'
import { removeReviewOrReply } from '@/firebase/handlers/reviewAndReplyHandlers/removeReviewOrReply'
import { UserCollections, MediaCollectionType } from '@/constants/enum'
import { IReviewItemCard } from '../../../../../interfaces'

type PropsType = {
	reply: IReviewItemCard
	reviewedItemId: number
	collectionType: MediaCollectionType
	onReply: (userName: string) => void
}

const ReplyCard: FC<PropsType> = ({
	reply,
	reviewedItemId,
	collectionType,
	onReply,
}) => {
	const { id, content, created_at, authorId, replyToUser } = reply
	const { userId } = useAuth()
	const { authorInfo, isReady } = useAuthorInfo(authorId)
	const [isEditing, setIsEditing] = useState<boolean>(false)
	const cardRef = useRef<HTMLDivElement | null>(null)
	const isCurrentUserItem = !!userId && userId === authorId
	const authorName = authorInfo?.displayName ?? 'Deleted user'

	const { isVisible, removeCard } = useRemovableCard(isReady, () =>
		removeReviewOrReply(id, {
			userId,
			reviewedItemId,
			collectionType: UserCollections.replies,
			reviewedItemCollectionType: collectionType,
		})
	)

	return (
		<CSSTransition
			in={isVisible}
			timeout={FADE_MS}
			classNames={FADE_TRANSITION}
			nodeRef={cardRef}
			unmountOnExit
		>
			<div
				ref={cardRef}
				className='relative p-3 md:p-4 bg-gray-800 rounded-lg flex flex-col gap-3'
			>
				{isCurrentUserItem && !isEditing && (
					<CardMenu
						onEdit={() => setIsEditing(true)}
						onDelete={removeCard}
					/>
				)}
				<div className='pr-12'>
					<CardAuthor
						name={authorName}
						photoURL={authorInfo?.photoURL ?? ''}
						createdAt={created_at}
						userId={authorInfo?.userId}
					/>
				</div>
				{isEditing ? (
					<EditReviewForm
						editedItem={reply}
						reviewedItemId={reviewedItemId}
						reviewedItemCollectionType={collectionType}
						onFormClose={() => setIsEditing(false)}
						isReplyItem
					/>
				) : (
					<>
						<ReviewText
							content={content}
							prefix={
								replyToUser && (
									<span className='mr-1 font-semibold'>{`${replyToUser},`}</span>
								)
							}
						/>
						<ReviewActions
							reviewId={id}
							reviewedItemId={reviewedItemId}
							collectionType={UserCollections.replies}
							reviewedItemCollectionType={collectionType}
							onReply={() => onReply(authorName)}
						/>
					</>
				)}
			</div>
		</CSSTransition>
	)
}

export default ReplyCard
