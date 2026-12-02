import { FC } from 'react'
import Section from '@/components/Section'
import EmptyList from '@/components/List/EmptyList'
import ItemCardGrid from '@/components/List/ItemCardGrid'
import ShowMoreButton from '@/components/List/ShowMoreButton'
import useItemsToShow from '@/hooks/useItemsToShow'
import { UserCollections } from '@/constants/enum'
import { IItemCard } from '../../../../../interfaces'

type PropsType = {
	itemsList: IItemCard[]
	title: string
}

const MovieOrTVShowPersonList: FC<PropsType> = ({ itemsList, title }) => {
	const {
		itemsToShow,
		toggleItemsToShow,
		isShowMoreButton,
		buttonText,
		listRef,
	} = useItemsToShow(itemsList, 8)

	if (!itemsList.length) return <EmptyList title={title} />

	return (
		<Section ref={listRef} title={title}>
			<ItemCardGrid
				items={itemsToShow}
				collectionType={UserCollections.person}
				cardOptions={{ isShowButton: false, isShowRole: true }}
			/>
			{isShowMoreButton && (
				<ShowMoreButton className='mt-8' onClick={toggleItemsToShow}>
					{buttonText}
				</ShowMoreButton>
			)}
		</Section>
	)
}

export default MovieOrTVShowPersonList
