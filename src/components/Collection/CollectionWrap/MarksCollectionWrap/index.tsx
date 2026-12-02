import { FC } from 'react'
import CardGrid from '@/components/List/CardGrid'
import ItemCardSmall from '@/components/List/ItemCardSmall'
import ShowMoreButton from '@/components/List/ShowMoreButton'
import useItemsToShow from '@/hooks/useItemsToShow'
import { IMark } from '../../../../../interfaces'

type PropsType = {
	items: IMark[]
}

const MarksCollectionWrap: FC<PropsType> = ({ items }) => {
	const {
		itemsToShow,
		toggleItemsToShow,
		isShowMoreButton,
		buttonText,
		listRef,
	} = useItemsToShow(items, 8, 180)

	return (
		<>
			<CardGrid ref={listRef} className='gap-y-6'>
				{itemsToShow.map(item => (
					<ItemCardSmall
						key={`${item.collectionType}-${item.markedItemId}`}
						itemId={item.markedItemId}
						mark={item.markValue}
						collectionType={item.collectionType}
						isLink
					/>
				))}
			</CardGrid>
			{isShowMoreButton && (
				<ShowMoreButton className='mt-8' onClick={toggleItemsToShow}>
					{buttonText}
				</ShowMoreButton>
			)}
		</>
	)
}

export default MarksCollectionWrap
