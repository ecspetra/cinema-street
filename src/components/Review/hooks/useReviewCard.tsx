import { useEffect, useState } from 'react'
import { IReviewAuthorInfo, IReviewItemCard } from '../../../../interfaces'
import { UserCollections } from '@/constants/enum'
import { removeReviewOrReply } from '@/firebase/handlers/reviewAndReplyHandlers/removeReviewOrReply'
import { getReplyListFromStorage } from '@/firebase/handlers/reviewAndReplyHandlers/getReplyListFromStorage'
import { getUserProfileInfo } from '@/firebase/handlers/profileHandlers/getUserProfileInfo'

type CollectionInfo = {
	id: string
	authorId?: string
	reviewedItemId?: number
	collectionType?: UserCollections.movie | UserCollections.tv
}

const useReviewCard = (collectionInfo: CollectionInfo, userId: string) => {
	const [replies, setReplies] = useState<IReviewItemCard[]>([])
	const [authorInfo, setAuthorInfo] = useState<IReviewAuthorInfo>({
		userId: '',
		photoURL: '',
		displayName: '',
	})
	const [isMounted, setIsMounted] = useState<boolean>(false)
	const { id, authorId, reviewedItemId, collectionType } = collectionInfo
	const isItemFromDB = !!authorId

	const removeReviewCard = () => {
		setIsMounted(false)

		setTimeout(() => {
			const itemConfig = {
				reviewedItemId: reviewedItemId!,
				userId,
				collectionType: UserCollections.reviews as
					| UserCollections.reviews
					| UserCollections.replies,
				reviewedItemCollectionType: collectionType!,
			}
			removeReviewOrReply(id, itemConfig).catch(() => {
				// Removal failed: show the card again
				setIsMounted(true)
			})
		}, 500)
	}

	useEffect(() => {
		if (reviewedItemId === undefined || !collectionType) return

		getReplyListFromStorage(reviewedItemId, id, collectionType).then(
			data => {
				setReplies(data)
			}
		)
	}, [reviewedItemId, id, collectionType])

	useEffect(() => {
		if (isItemFromDB) {
			getUserProfileInfo(authorId!)
				.then(data => {
					// The author may have deleted their account
					if (!data?.info) return

					setAuthorInfo({
						userId: data.info.id,
						photoURL: data.info.photoURL,
						displayName: data.info.displayName,
					})
				})
				.catch(() => {})
				.finally(() => {
					setIsMounted(true)
				})
		} else {
			setIsMounted(true)
		}
	}, [isItemFromDB])

	return { isMounted, replies, isItemFromDB, authorInfo, removeReviewCard }
}

export default useReviewCard
