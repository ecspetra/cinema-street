import { FC } from 'react'
import Button from '@/app/components/UI/Button'
import ReplyCard from '@/components/Review/ReplyList/ReplyCard'
import usePagedItems from '@/components/Review/hooks/usePagedItems'
import { UserCollections } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'

type PropsType = {
	replies: IReviewItemCard[]
	reviewedItemId: number
	collectionType: UserCollections.movie | UserCollections.tv
	onReply: (userName: string) => void
}

const ReplyList: FC<PropsType> = ({
	replies,
	reviewedItemId,
	collectionType,
	onReply,
}) => {
	const { visibleItems, isShowMoreButton, buttonText, toggleVisibleItems } =
		usePagedItems(replies, 2)

	if (!replies.length) return null

	return (
		<div className='flex flex-col gap-3'>
			{visibleItems.map(reply => (
				<ReplyCard
					key={reply.id}
					reply={reply}
					reviewedItemId={reviewedItemId}
					collectionType={collectionType}
					onReply={onReply}
				/>
			))}
			{isShowMoreButton && (
				<Button className='mx-auto' context='empty' onClick={toggleVisibleItems}>
					{buttonText}
				</Button>
			)}
		</div>
	)
}

export default ReplyList
