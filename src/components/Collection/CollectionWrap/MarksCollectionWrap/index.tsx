import { FC } from 'react'
import ItemCardSmall from '@/components/List/ItemCardSmall'
import ShowAllButton from '@/components/List/ShowAllButton'
import useItemsToShow from '@/hooks/useItemsToShow'
import { IMark } from '../../../../../interfaces'

type PropsType = {
	items: IMark[]
}

const MarksCollectionWrap: FC<PropsType> = ({ items }) => {
	const { itemsToShow, toggleItemsToShow, isShowMoreButton, buttonText, listRef } =
		useItemsToShow(items, 8, 180)

	return (
		<>
			<div ref={listRef} className='card-grid gap-y-6'>
				{itemsToShow.map(item => (
					<ItemCardSmall
						key={`${item.collectionType}-${item.markedItemId}`}
						itemId={item.markedItemId}
						mark={item.markValue}
						collectionType={item.collectionType}
						isLink
					/>
				))}
			</div>
			{isShowMoreButton && (
				<ShowAllButton onClick={toggleItemsToShow}>{buttonText}</ShowAllButton>
			)}
		</>
	)
}

export default MarksCollectionWrap
