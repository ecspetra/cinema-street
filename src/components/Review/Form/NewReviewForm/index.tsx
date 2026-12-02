import { FC, FormEvent, useState } from 'react'
import { uuidv4 } from '@firebase/util'
import moment from 'moment'
import Textarea from '@/app/components/UI/Input/Textarea'
import Title from '@/app/components/UI/Title/Title'
import Button from '@/app/components/UI/Button'
import Loader from '@/components/Loader'
import { useAuth } from '@/context/AuthProvider'
import { useModal } from '@/context/ModalProvider'
import { openLoginModal, showErrorNotification } from '@/handlers/handleModals'
import { createReviewOrReply } from '@/firebase/handlers/reviewAndReplyHandlers/createReviewOrReply'
import { ERROR_MESSAGES } from '@/constants/errorMessages'
import { UserCollections } from '@/constants/enum'
import { IReviewItemCard } from '../../../../../interfaces'

type PropsType = {
	reviewedItemId: number
	reviewedItemCollectionType: UserCollections.movie | UserCollections.tv
	// Set when the form answers a review
	reply?: {
		reviewId: string
		reviewAuthorId?: string
		replyToUser: string
		onClose: () => void
	}
}

const NewReviewForm: FC<PropsType> = ({
	reviewedItemId,
	reviewedItemCollectionType,
	reply,
}) => {
	const [content, setContent] = useState<string>('')
	const [error, setError] = useState<string>('')
	const [isLoading, setIsLoading] = useState<boolean>(false)
	const { userId } = useAuth()
	const { showModal } = useModal()
	const formId = reply ? `reply-${reply.reviewId}` : `review-${reviewedItemId}`

	const handleSubmit = async (event: FormEvent) => {
		event.preventDefault()

		if (!userId) {
			openLoginModal(showModal)
			return
		}

		if (!content.trim()) {
			setError(ERROR_MESSAGES.REQUIRED_FIELD)
			return
		}

		const newItem: IReviewItemCard = {
			id: uuidv4(),
			content: content.trim(),
			created_at: moment().format(),
			authorId: userId,
			reviewedItemId,
			reviewedItemCollectionType,
			...(reply && {
				reviewId: reply.reviewId,
				replyToUser: reply.replyToUser,
				...(reply.reviewAuthorId && { reviewAuthorId: reply.reviewAuthorId }),
			}),
		}

		setIsLoading(true)

		try {
			await createReviewOrReply(userId, {
				newItem,
				reviewedItemId,
				collectionType: reply
					? UserCollections.replies
					: UserCollections.reviews,
				reviewedItemCollectionType,
			})
			setContent('')
			reply?.onClose()
		} catch {
			showErrorNotification(showModal)
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<form onSubmit={handleSubmit} noValidate className={reply ? 'mt-6' : 'mt-4'}>
			{reply ? (
				<Title variant='h3'>{`Leave your reply to ${reply.replyToUser}`}</Title>
			) : (
				<Title>Leave your review</Title>
			)}
			<Textarea
				id={formId}
				label={reply ? 'Your reply' : 'Your review'}
				onChange={value => {
					setContent(value)
					setError('')
				}}
				value={content}
				error={error}
			/>
			<div className='mt-6 flex flex-col sm:flex-row gap-2'>
				<Button type='submit' disabled={isLoading}>
					{isLoading ? (
						<Loader type='static' />
					) : reply ? (
						'Submit reply'
					) : (
						'Submit review'
					)}
				</Button>
				{reply && (
					<Button context='filledDark' onClick={reply.onClose}>
						Cancel
					</Button>
				)}
			</div>
		</form>
	)
}

export default NewReviewForm
