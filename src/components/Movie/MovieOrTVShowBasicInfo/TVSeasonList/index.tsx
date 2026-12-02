import { FC } from 'react'
import Section from '@/components/Section'
import EmptyList from '@/components/List/EmptyList'
import ShowMoreButton from '@/components/List/ShowMoreButton'
import TVSeasonCard from '@/components/Movie/MovieOrTVShowBasicInfo/TVSeasonList/TVSeasonCard'
import useItemsToShow from '@/hooks/useItemsToShow'
import { ITVSeasonCard } from '../../../../../interfaces'

type PropsType = {
	seasonsList: ITVSeasonCard[]
}

const TVSeasonsList: FC<PropsType> = ({ seasonsList }) => {
	const {
		itemsToShow,
		toggleItemsToShow,
		isShowMoreButton,
		buttonText,
		listRef,
	} = useItemsToShow(seasonsList, 2)

	if (!seasonsList.length) return <EmptyList title='Seasons' />

	return (
		<Section ref={listRef} title='Seasons'>
			<div className='flex flex-col gap-6'>
				{itemsToShow.map(season => (
					<TVSeasonCard key={season.id} season={season} />
				))}
			</div>
			{isShowMoreButton && (
				<ShowMoreButton className='mt-8' onClick={toggleItemsToShow}>
					{buttonText}
				</ShowMoreButton>
			)}
		</Section>
	)
}

export default TVSeasonsList
