import { FC } from 'react'
import ButtonLink from '@/app/components/UI/Button/ButtonLink'
import ItemCardGrid from '@/components/List/ItemCardGrid'
import { ItemCollectionType, UserCollections } from '@/constants/enum'
import { getSpecificCollectionLink } from '@/constants/paths'
import { IItemCard } from '../../../../interfaces'

const COLLECTION_NAMES: Record<ItemCollectionType, string> = {
	[UserCollections.movie]: 'movie',
	[UserCollections.tv]: 'TV show',
	[UserCollections.person]: 'person',
}

type PropsType = {
	items: IItemCard[]
	collectionType: ItemCollectionType
	collectionPageOwnerId?: string
}

const ItemsCollectionWrap: FC<PropsType> = ({
	items,
	collectionType,
	collectionPageOwnerId,
}) => (
	<>
		<ItemCardGrid
			items={items}
			collectionType={collectionType}
			cardOptions={{ isShowButton: false }}
		/>
		{collectionPageOwnerId && (
			<ButtonLink
				href={getSpecificCollectionLink(
					collectionType,
					collectionPageOwnerId
				)}
				className='mx-auto mt-8'
			>
				{`View ${COLLECTION_NAMES[collectionType]} collection`}
			</ButtonLink>
		)}
	</>
)

export default ItemsCollectionWrap
