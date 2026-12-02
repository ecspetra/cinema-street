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
import useRemovableCard from '@/components/Review/hooks/useRemovableCard'
import { useAuth } from '@/context/AuthProvider'
import { removeReviewOrReply } from '@/firebase/handlers/reviewAndReplyHandlers/removeReviewOrReply'
import { UserCollections, MediaCollectionType } from '@/constants/enum'
import { getTmdbImageUrl } from '@/constants/images'
import { FADE_MS, FADE_TRANSITION } from '@/constants/transitions'
import { IReviewItemCard } from '../../../../../interfaces'

type PropsType = {
	review: IReviewItemCard
	collectionType: MediaCollectionType
	defaultReviewedItemId?: number
	isShowReviewedItem?: boolean
}

const getTMDBAvatar = (avatarPath?: string) =>
	avatarPath?.startsWith('/http')
		? avatarPath.slice(1)
		: getTmdbImageUrl(avatarPath, 'original')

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
			timeout={FADE_MS}
			classNames={FADE_TRANSITION}
			nodeRef={cardRef}
			unmountOnExit
		>
			<article
				ref={cardRef}
				className='relative flex flex-col gap-3.5 sm:gap-[18px] px-4 py-[18px] sm:px-[26px] sm:py-6 bg-gray-900 border border-white/10 rounded-lg'
			>
				{isCurrentUserItem && !isEditing && (
					<CardMenu
						onEdit={() => setIsEditing(true)}
						onDelete={removeCard}
					/>
				)}
				{isShowReviewedItem && (
					<ItemCardSmall
						itemId={reviewedItemId}
						collectionType={collectionType}
						className='!w-[72px]'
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
						<ReviewText
							content={content}
							className='max-w-[70ch] pr-11 text-[15px] sm:text-[17px] font-light leading-[1.65] sm:leading-[1.75]'
						/>
						<div className='flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-4 border-t border-white/[0.12]'>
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
