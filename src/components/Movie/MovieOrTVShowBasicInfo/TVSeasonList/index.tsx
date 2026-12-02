import { FC } from 'react'
import Title from '@/app/components/UI/Title/Title'
import EmptyList from '@/components/List/EmptyList'
import ShowAllButton from '@/components/List/ShowAllButton'
import TVSeasonCard from '@/components/Movie/MovieOrTVShowBasicInfo/TVSeasonList/TVSeasonCard'
import useItemsToShow from '@/hooks/useItemsToShow'
import { ITVSeasonCard } from '../../../../../interfaces'

type PropsType = {
	seasonsList: ITVSeasonCard[]
}

const TVSeasonsList: FC<PropsType> = ({ seasonsList }) => {
	const { itemsToShow, toggleItemsToShow, isShowMoreButton, buttonText, listRef } =
		useItemsToShow(seasonsList, 2)

	if (!seasonsList.length) return <EmptyList title='Seasons' />

	return (
		<section ref={listRef} className='section'>
			<Title>Seasons</Title>
			<div className='flex flex-col gap-6'>
				{itemsToShow.map(season => (
					<TVSeasonCard key={season.id} season={season} />
				))}
			</div>
			{isShowMoreButton && (
				<ShowAllButton onClick={toggleItemsToShow}>{buttonText}</ShowAllButton>
			)}
		</section>
	)
}

export default TVSeasonsList
