import { FC } from 'react'
import Section from '@/components/Section'
import ShowMoreButton from '@/components/List/ShowMoreButton'
import EmptyList from '@/components/List/EmptyList'
import ReviewCard from '@/components/Review/ReviewList/ReviewCard'
import useReviewList from '@/components/Review/hooks/useReviewList'
import usePagedItems from '@/hooks/usePagedItems'
import useScrollToTop from '@/hooks/useScrollToTop'
import { UserCollections, MediaCollectionType } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'

type PropsType = {
	reviews: IReviewItemCard[]
	collectionType?: MediaCollectionType
	reviewedItemId?: number
	isCollectionList?: boolean
	collectionOwnerId?: string
}

const ReviewList: FC<PropsType> = ({
	reviews,
	collectionType,
	reviewedItemId,
	isCollectionList = false,
	collectionOwnerId,
}) => {
	const items = useReviewList(
		reviews,
		isCollectionList
			? { isCollectionList, collectionOwnerId }
			: { isCollectionList, reviewedItemId, collectionType }
	)
	const {
		visibleItems,
		isShowMoreButton,
		buttonText,
		toggleVisibleItems,
		isCollapsing,
	} = usePagedItems(items, 3)
	const { listRef, scrollToTop } = useScrollToTop(100)

	if (!items.length) {
		return (
			<EmptyList
				title='Reviews'
				text={
					isCollectionList
						? 'Please write a review before you can see it here'
						: 'No reviews yet'
				}
			/>
		)
	}

	return (
		<Section ref={listRef} title='Reviews'>
			<div className='flex flex-col gap-4'>
				{visibleItems.map(item => (
					<ReviewCard
						key={item.id}
						review={item}
						collectionType={
							collectionType ??
							item.reviewedItemCollectionType ??
							UserCollections.movie
						}
						defaultReviewedItemId={reviewedItemId}
						isShowReviewedItem={isCollectionList}
					/>
				))}
				{isShowMoreButton && (
					<ShowMoreButton
						onClick={() => {
							if (isCollapsing) scrollToTop()
							toggleVisibleItems()
						}}
					>
						{buttonText}
					</ShowMoreButton>
				)}
			</div>
		</Section>
	)
}

export default ReviewList
