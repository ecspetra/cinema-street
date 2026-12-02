import { FC } from 'react'
import Section from '@/components/Section'
import EmptyList from '@/components/List/EmptyList'
import ItemCardGrid from '@/components/List/ItemCardGrid'
import useSpecificCollectionItemsList from '@/components/Collection/hooks/useSpecificCollectionItemsList'
import { ItemCollectionType } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

type PropsType = {
	collectionType: ItemCollectionType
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
		<Section title={title}>
			<ItemCardGrid
				items={items}
				collectionType={collectionType}
				isLoading={isLoading}
				hasMore={hasMore}
				onShowMore={showMore}
				cardOptions={{ isCollectionListItem: true }}
			/>
		</Section>
	)
}

export default SpecificCollectionItemsList
