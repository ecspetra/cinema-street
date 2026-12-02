import { FC } from 'react'
import Section from '@/components/Section'
import EmptyList from '@/components/List/EmptyList'
import ReviewList from '@/components/Review/ReviewList'
import MarksCollectionWrap from '@/components/Collection/CollectionWrap/MarksCollectionWrap'
import ItemsCollectionWrap from '@/components/Collection/ItemsCollectionWrap'
import { UserCollections, ItemCollectionType } from '@/constants/enum'
import { IItemCard, IMark, IReviewItemCard } from '../../../../interfaces'

type PropsType = { title: string; isCurrentUserCollection: boolean } & (
	| {
			collectionType: ItemCollectionType
			items: IItemCard[]
			ownerId?: string
	  }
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
	[UserCollections.reviews]:
		'Please write a review before you can see it here',
}

const CollectionWrap: FC<PropsType> = props => {
	const { title, isCurrentUserCollection } = props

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
		<Section title={title}>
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
		</Section>
	)
}

export default CollectionWrap
