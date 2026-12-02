import { FC } from 'react'
import Title from '@/app/components/UI/Title/Title'
import Button from '@/app/components/UI/Button'
import EmptyList from '@/components/List/EmptyList'
import ReviewCard from '@/components/Review/ReviewList/ReviewCard'
import useReviewList from '@/components/Review/hooks/useReviewList'
import usePagedItems from '@/components/Review/hooks/usePagedItems'
import useScrollToTop from '@/hooks/useScrollToTop'
import { UserCollections } from '@/constants/enum'
import { IReviewItemCard } from '../../../../interfaces'

type PropsType = {
	reviews: IReviewItemCard[]
	// Movie or TV show page
	collectionType?: UserCollections.movie | UserCollections.tv
	reviewedItemId?: number
	// Collection or profile page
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
	const { visibleItems, isShowMoreButton, buttonText, toggleVisibleItems, isCollapsing } =
		usePagedItems(items, 3)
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
		<section ref={listRef} className='section'>
			<Title>Reviews</Title>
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
					<Button
						className='mx-auto'
						context='empty'
						onClick={() => {
							if (isCollapsing) scrollToTop()
							toggleVisibleItems()
						}}
					>
						{buttonText}
					</Button>
				)}
			</div>
		</section>
	)
}

export default ReviewList
