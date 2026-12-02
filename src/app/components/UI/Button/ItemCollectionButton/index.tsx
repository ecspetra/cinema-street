import { FC } from 'react'
import CollectionButton from '@/app/components/UI/Button/CollectionButton'
import {
	CollectionItem,
	useCollectionButton,
} from '@/hooks/useCollectionButton'
import { ItemCollectionType } from '@/constants/enum'

type PropsType = {
	item: CollectionItem
	collectionType: ItemCollectionType
	className?: string
}

const ItemCollectionButton: FC<PropsType> = ({
	item,
	collectionType,
	className = '!w-auto',
}) => {
	const { isLoadingCollection, isCollectionItem, onToggle } =
		useCollectionButton(item, collectionType)

	return (
		<CollectionButton
			className={className}
			isLoadingCollection={isLoadingCollection}
			isCollectionItem={isCollectionItem}
			onClick={onToggle}
		/>
	)
}

export default ItemCollectionButton
