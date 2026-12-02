import { FC, useRef, useState } from 'react'
import { CSSTransition } from 'react-transition-group'
import CardAuthor from '@/components/Review/CardAuthor'
import CardMenu from '@/components/Review/CardMenu'
import ReviewText from '@/components/Review/ReviewText'
import ReviewActions from '@/components/Review/ReviewList/ReviewCard/ReviewActions'
import NewReviewForm from '@/components/Review/Form/NewReviewForm'
import EditReviewForm from '@/components/Review/Form/EditReviewForm'
import ReplyList from '@/components/Review/ReplyList'
import ItemCardSmall from '@/components/List/ItemCardSmall'
import useAuthorInfo from '@/components/Review/hooks/useAuthorInfo'
import useReplyList from '@/components/Review/hooks/useReplyList'
import useRemovableCard, {
	CARD_FADE_MS,
} from '@/components/Review/hooks/useRemovableCard'
import { useAuth } from '@/context/AuthProvider'
import { removeReviewOrReply } from '@/firebase/handlers/reviewAndReplyHandlers/removeReviewOrReply'
import { UserCollections } from '@/constants/enum'
import { ORIGINAL_IMAGE_SRC } from '@/constants/images'
import { IReviewItemCard } from '../../../../../interfaces'

type PropsType = {
	review: IReviewItemCard
	collectionType: UserCollections.movie | UserCollections.tv
	// Id of the movie or TV show whose page shows the review
	defaultReviewedItemId?: number
	// Collection pages show which movie the review is about
	isShowReviewedItem?: boolean
}

// TMDB avatar paths are either a TMDB image or a full URL after a slash
const getTMDBAvatar = (avatarPath?: string) => {
	if (!avatarPath) return ''
	if (avatarPath.startsWith('/http')) return avatarPath.slice(1)

	return ORIGINAL_IMAGE_SRC.replace('{imageSrc}', avatarPath)
}

const ReviewCard: FC<PropsType> = ({
	review,
	collectionType,
	defaultReviewedItemId,
	isShowReviewedItem = false,
}) => {
	const { id, content, author, created_at, avatar_path, authorId } = review
	const reviewedItemId = review.reviewedItemId ?? defaultReviewedItemId!
	const { userId } = useAuth()
	const { authorInfo, isReady } = useAuthorInfo(authorId)
	const replies = useReplyList(id, reviewedItemId, collectionType)
	const [isEditing, setIsEditing] = useState<boolean>(false)
	const [replyToUser, setReplyToUser] = useState<string | null>(null)
	const cardRef = useRef<HTMLDivElement | null>(null)
	const isSiteReview = !!authorId
	const isCurrentUserItem = isSiteReview && userId === authorId
	const authorName = isSiteReview
		? authorInfo?.displayName ?? 'Deleted user'
		: author ?? 'TMDB user'

	const { isVisible, removeCard } = useRemovableCard(isReady, () =>
		removeReviewOrReply(id, {
			userId,
			reviewedItemId,
			collectionType: UserCollections.reviews,
			reviewedItemCollectionType: collectionType,
		})
	)

	return (
		<CSSTransition
			in={isVisible}
			timeout={CARD_FADE_MS}
			classNames='fade'
			nodeRef={cardRef}
			unmountOnExit
		>
			<article ref={cardRef} className='review-card'>
				{isCurrentUserItem && !isEditing && (
					<CardMenu onEdit={() => setIsEditing(true)} onDelete={removeCard} />
				)}
				{isShowReviewedItem && (
					<ItemCardSmall
						itemId={reviewedItemId}
						collectionType={collectionType}
						className='review-card__poster'
						isLink
					/>
				)}
				{isEditing ? (
					<EditReviewForm
						editedItem={review}
						reviewedItemId={reviewedItemId}
						reviewedItemCollectionType={collectionType}
						onFormClose={() => setIsEditing(false)}
					/>
				) : (
					<>
						<ReviewText content={content} className='review-card__text' />
						<div className='review-card__footer'>
							<CardAuthor
								name={authorName}
								photoURL={
									isSiteReview
										? authorInfo?.photoURL ?? ''
										: getTMDBAvatar(avatar_path)
								}
								createdAt={created_at}
								userId={authorInfo?.userId}
							/>
							<ReviewActions
								reviewId={id}
								reviewedItemId={reviewedItemId}
								collectionType={UserCollections.reviews}
								reviewedItemCollectionType={collectionType}
								onReply={() => setReplyToUser(authorName)}
							/>
						</div>
						<ReplyList
							replies={replies}
							reviewedItemId={reviewedItemId}
							collectionType={collectionType}
							onReply={setReplyToUser}
						/>
						{replyToUser && (
							<NewReviewForm
								reviewedItemId={reviewedItemId}
								reviewedItemCollectionType={collectionType}
								reply={{
									reviewId: id,
									reviewAuthorId: authorId,
									replyToUser,
									onClose: () => setReplyToUser(null),
								}}
							/>
						)}
					</>
				)}
			</article>
		</CSSTransition>
	)
}

export default ReviewCard
