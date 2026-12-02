import { FC } from 'react'
import ShowMoreButton from '@/components/List/ShowMoreButton'
import ReplyCard from '@/components/Review/ReplyList/ReplyCard'
import usePagedItems from '@/hooks/usePagedItems'
import { MediaCollectionType } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'

type PropsType = {
	replies: IReviewItemCard[]
	reviewedItemId: number
	collectionType: MediaCollectionType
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
				<ShowMoreButton onClick={toggleVisibleItems}>
					{buttonText}
				</ShowMoreButton>
			)}
		</div>
	)
}

export default ReplyList
