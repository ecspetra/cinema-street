import { FC } from 'react'
import Loader from '@/components/Loader'
import CardGrid from '@/components/List/CardGrid'
import ItemCard, { ItemCardOptions } from '@/components/List/ItemCard'
import ShowMoreButton from '@/components/List/ShowMoreButton'
import { SearchCollectionType } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

type PropsType = {
	items: IItemCard[]
	collectionType: SearchCollectionType
	isLoading?: boolean
	hasMore?: boolean
	onShowMore?: () => void
	isFeatured?: boolean
	cardOptions?: ItemCardOptions
}

const ItemCardGrid: FC<PropsType> = ({
	items,
	collectionType,
	isLoading = false,
	hasMore = false,
	onShowMore,
	isFeatured = false,
	cardOptions,
}) => (
	<>
		<CardGrid>
			{items.map((item, idx) => (
				<ItemCard
					key={item.id}
					item={item}
					collectionType={collectionType}
					isFeatured={isFeatured && idx === 0}
					{...cardOptions}
				/>
			))}
		</CardGrid>
		{isLoading && <Loader type='static' className='my-4' />}
		{hasMore && !isLoading && onShowMore && (
			<ShowMoreButton onClick={onShowMore} />
		)}
	</>
)

export default ItemCardGrid
