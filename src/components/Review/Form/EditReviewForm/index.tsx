import { FC, FormEvent, useState } from 'react'
import Textarea from '@/app/components/UI/Input/Textarea'
import Button from '@/app/components/UI/Button'
import Loader from '@/components/Loader'
import { useModal } from '@/context/ModalProvider'
import { showErrorNotification } from '@/handlers/handleModals'
import { updateReviewOrReply } from '@/firebase/handlers/reviewAndReplyHandlers/updateReviewOrReply'
import { ERROR_MESSAGES } from '@/constants/errorMessages'
import { UserCollections } from '@/constants/enum'
import { IReviewItemCard } from '../../../../../interfaces'

type PropsType = {
	editedItem: IReviewItemCard
	reviewedItemId: number
	reviewedItemCollectionType: UserCollections.movie | UserCollections.tv
	onFormClose: () => void
	isReplyItem?: boolean
}

const EditReviewForm: FC<PropsType> = ({
	editedItem,
	reviewedItemId,
	reviewedItemCollectionType,
	onFormClose,
	isReplyItem = false,
}) => {
	const [content, setContent] = useState<string>(editedItem.content)
	const [error, setError] = useState<string>('')
	const [isLoading, setIsLoading] = useState<boolean>(false)
	const { showModal } = useModal()

	const handleSubmit = async (event: FormEvent) => {
		event.preventDefault()

		if (!content.trim()) {
			setError(ERROR_MESSAGES.REQUIRED_FIELD)
			return
		}

		setIsLoading(true)

		try {
			await updateReviewOrReply(editedItem.authorId!, {
				itemId: editedItem.id,
				content: content.trim(),
				reviewedItemId,
				collectionType: isReplyItem
					? UserCollections.replies
					: UserCollections.reviews,
				reviewedItemCollectionType,
			})
			onFormClose()
		} catch {
			showErrorNotification(showModal)
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<form onSubmit={handleSubmit} noValidate className='w-full'>
			<Textarea
				id={`edit-${editedItem.id}`}
				label={isReplyItem ? 'Edit reply' : 'Edit review'}
				onChange={value => {
					setContent(value)
					setError('')
				}}
				value={content}
				error={error}
			/>
			<div className='mt-6 flex flex-col sm:flex-row gap-2'>
				<Button type='submit' disabled={isLoading}>
					{isLoading ? <Loader type='static' /> : 'Update'}
				</Button>
				<Button context='filledDark' onClick={onFormClose}>
					Cancel
				</Button>
			</div>
		</form>
	)
}

export default EditReviewForm
