import { FC } from 'react'
import Title from '@/app/components/UI/Title/Title'
import EmptyList from '@/components/List/EmptyList'
import ItemCard from '@/components/List/ItemCard'
import ShowAllButton from '@/components/List/ShowAllButton'
import useItemsToShow from '@/hooks/useItemsToShow'
import { UserCollections } from '@/constants/enum'
import { IItemCard } from '../../../../../interfaces'

type PropsType = {
	itemsList: IItemCard[]
	title: string
}

// Cast or crew of a movie or TV show
const MovieOrTVShowPersonList: FC<PropsType> = ({ itemsList, title }) => {
	const { itemsToShow, toggleItemsToShow, isShowMoreButton, buttonText, listRef } =
		useItemsToShow(itemsList, 8)

	if (!itemsList.length) return <EmptyList title={title} />

	return (
		<section ref={listRef} className='section'>
			<Title>{title}</Title>
			<div className='card-grid'>
				{itemsToShow.map(item => (
					<ItemCard
						key={item.id}
						item={item}
						isShowButton={false}
						collectionType={UserCollections.person}
						isShowRole
					/>
				))}
			</div>
			{isShowMoreButton && (
				<ShowAllButton onClick={toggleItemsToShow}>{buttonText}</ShowAllButton>
			)}
		</section>
	)
}

export default MovieOrTVShowPersonList
