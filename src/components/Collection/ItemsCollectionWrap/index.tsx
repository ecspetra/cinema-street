import { FC } from 'react'
import Link from 'next/link'
import ItemCard from '@/components/List/ItemCard'
import { UserCollections } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

const COLLECTION_NAMES = {
	[UserCollections.movie]: 'movie',
	[UserCollections.tv]: 'TV show',
	[UserCollections.person]: 'person',
}

type PropsType = {
	items: IItemCard[]
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
	// Only the signed-in user's own collection has a page per type
	collectionPageOwnerId?: string
}

const ItemsCollectionWrap: FC<PropsType> = ({
	items,
	collectionType,
	collectionPageOwnerId,
}) => (
	<>
		<div className='card-grid'>
			{items.map(item => (
				<ItemCard
					item={item}
					collectionType={collectionType}
					key={item.id}
					isShowButton={false}
				/>
			))}
		</div>
		{collectionPageOwnerId && (
			<Link
				href={`/collection/${collectionType}?uid=${collectionPageOwnerId}`}
				className='w-full md:w-60 min-h-[44px] text-sm border border-white/40 duration-300 font-medium leading-none rounded hover:border-white hover:bg-white/10 px-4 py-2.5 flex justify-center items-center mx-auto mt-8'
			>
				{`View ${COLLECTION_NAMES[collectionType]} collection`}
			</Link>
		)}
	</>
)

export default ItemsCollectionWrap
