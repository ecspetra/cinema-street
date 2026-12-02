import { FC } from 'react'
import Title from '@/app/components/UI/Title/Title'
import EmptyList from '@/components/List/EmptyList'
import ReviewList from '@/components/Review/ReviewList'
import MarksCollectionWrap from '@/components/Collection/CollectionWrap/MarksCollectionWrap'
import ItemsCollectionWrap from '@/components/Collection/ItemsCollectionWrap'
import { UserCollections } from '@/constants/enum'
import { IItemCard, IMark, IReviewItemCard } from '../../../../interfaces'

type ItemsCollectionType =
	| UserCollections.movie
	| UserCollections.tv
	| UserCollections.person

type PropsType = { title: string; isCurrentUserCollection: boolean } & (
	| { collectionType: ItemsCollectionType; items: IItemCard[]; ownerId?: string }
	| { collectionType: UserCollections.marks; items: IMark[] }
	| {
			collectionType: UserCollections.reviews
			items: IReviewItemCard[]
			ownerId?: string
	  }
)

const EMPTY_COLLECTION_TEXTS = {
	[UserCollections.movie]: 'Please add some movies to your collection',
	[UserCollections.tv]: 'Please add some TV shows to your collection',
	[UserCollections.person]: 'Please add some persons to your collection',
	[UserCollections.marks]: 'Please rate something before you can see it here',
	[UserCollections.reviews]: 'Please write a review before you can see it here',
}

const CollectionWrap: FC<PropsType> = props => {
	const { title, isCurrentUserCollection } = props

	// Review lists render their own title and empty state
	if (props.collectionType === UserCollections.reviews) {
		return (
			<ReviewList
				reviews={props.items}
				collectionOwnerId={props.ownerId}
				isCollectionList
			/>
		)
	}

	if (!props.items.length) {
		return (
			<EmptyList
				title={title}
				text={
					isCurrentUserCollection
						? EMPTY_COLLECTION_TEXTS[props.collectionType]
						: undefined
				}
				className='text-gray-300'
			/>
		)
	}

	return (
		<section className='section'>
			<Title>{title}</Title>
			{props.collectionType === UserCollections.marks ? (
				<MarksCollectionWrap items={props.items} />
			) : (
				<ItemsCollectionWrap
					items={props.items}
					collectionType={props.collectionType}
					collectionPageOwnerId={
						isCurrentUserCollection ? props.ownerId : undefined
					}
				/>
			)}
		</section>
	)
}

export default CollectionWrap
