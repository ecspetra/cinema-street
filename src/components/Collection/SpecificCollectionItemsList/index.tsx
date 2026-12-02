import { FC } from 'react'
import Button from '@/app/components/UI/Button'
import Title from '@/app/components/UI/Title/Title'
import Loader from '@/components/Loader'
import EmptyList from '@/components/List/EmptyList'
import ItemCard from '@/components/List/ItemCard'
import useSpecificCollectionItemsList from '@/components/Collection/hooks/useSpecificCollectionItemsList'
import { UserCollections } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

type PropsType = {
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
	items: IItemCard[]
	isMoreDataAvailable: boolean
	title: string
}

const SpecificCollectionItemsList: FC<PropsType> = ({
	collectionType,
	items: initialItems,
	isMoreDataAvailable,
	title,
}) => {
	const { items, hasMore, isLoading, showMore } =
		useSpecificCollectionItemsList(
			initialItems,
			isMoreDataAvailable,
			collectionType
		)

	if (!items.length && !isLoading) return <EmptyList title={title} />

	return (
		<section className='section'>
			<Title>{title}</Title>
			<div className='card-grid'>
				{items.map(item => (
					<ItemCard
						key={item.id}
						item={item}
						collectionType={collectionType}
						isCollectionListItem
					/>
				))}
			</div>
			{isLoading && <Loader type='static' className='my-4' />}
			{hasMore && !isLoading && (
				<Button className='mx-auto' context='empty' onClick={showMore}>
					Show more
				</Button>
			)}
		</section>
	)
}

export default SpecificCollectionItemsList
