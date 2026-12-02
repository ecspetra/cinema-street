import { FC } from 'react'
import HomePageSliderItemsList from '@/components/HomePageSlider/HomePageSliderItemsList'
import HomeScreen from '@/components/HomePageSlider/HomeScreen'
import useHomePageSlider from '@/components/HomePageSlider/hooks/useHomePageSlider'
import Loader from '@/components/Loader'
import Title from '@/app/components/UI/Title/Title'
import { IFetchedResult, IUpcomingMovieItem } from '../../../interfaces'

type PropsType = {
	itemsList: IFetchedResult<IUpcomingMovieItem>
}

const HomePageSlider: FC<PropsType> = ({ itemsList }) => {
	const { movie, isFailed, selectedItem, setSelectedItem } =
		useHomePageSlider(itemsList)

	return (
		<>
			{movie ? (
				<HomeScreen key={movie.info.id} movie={movie} />
			) : (
				selectedItem && (
					<div className='relative -mt-header -mx-gutter px-gutter h-[560px] md:h-[min(92vh,1100px)] bg-dusk flex items-center justify-center text-center'>
						{isFailed ? (
							<p>
								This movie could not be loaded. Choose another
								one below.
							</p>
						) : (
							<Loader type='static' />
						)}
					</div>
				)
			)}
			<div className='-mx-gutter px-gutter border-y border-white/15 py-6 mb-10'>
				<Title variant='h2'>Upcoming movies</Title>
				<HomePageSliderItemsList
					itemsList={itemsList.items}
					isMoreDataAvailable={itemsList.isMoreDataAvailable}
					selectedItemId={selectedItem?.id}
					onSelectItem={setSelectedItem}
				/>
			</div>
		</>
	)
}

export default HomePageSlider
