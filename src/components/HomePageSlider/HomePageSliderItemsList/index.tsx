import { FC, Dispatch, SetStateAction, useRef } from 'react'
import Loader from '@/components/Loader'
import moment from 'moment'
import classNames from 'classnames'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'
import { URL_TO_FETCH_UPCOMING_MOVIE_LIST } from '@/constants/linksToFetch'
import { IUpcomingMovieItem } from '../../../../interfaces'
import { SLIDER_IMAGE_SRC } from '@/constants/images'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'

type PropsType = {
	itemsList: IUpcomingMovieItem[]
	isMoreDataAvailable: boolean
	onSelectItem: Dispatch<SetStateAction<IUpcomingMovieItem>>
	selectedItemId?: number
}

const HomePageSliderItemsList: FC<PropsType> = ({
	itemsList,
	isMoreDataAvailable,
	onSelectItem,
	selectedItemId,
}) => {
	const containerRef = useRef<HTMLDivElement | null>(null)

	const { isLoading, items } = useInfiniteScroll(
		containerRef,
		itemsList,
		isMoreDataAvailable,
		URL_TO_FETCH_UPCOMING_MOVIE_LIST
	)

	return (
		<div
			ref={containerRef}
			className='flex gap-2 overflow-x-auto p-0.5 pb-3 [scrollbar-width:thin] [scrollbar-color:#3a3a3a_transparent]'
		>
			{!items.length ? (
				<span className='mt-4 mx-auto'>No results found</span>
			) : (
				items.map(item => {
					const isSelected = selectedItemId === item.id

					return (
						<button
							key={item.id}
							type='button'
							aria-pressed={isSelected}
							onClick={() => onSelectItem(item)}
							className='group flex-none w-[clamp(200px,15vw,290px)] text-left'
						>
							<img
								src={
									item.backdrop_path
										? SLIDER_IMAGE_SRC.replace(
												'{imageSrc}',
												item.backdrop_path
										  )
										: defaultMovieImage.src
								}
								alt=''
								loading='lazy'
								className={classNames(
									'w-full aspect-video object-cover rounded bg-gray-800 duration-300',
									isSelected
										? 'ring-2 ring-coral'
										: 'opacity-60 group-hover:opacity-100'
								)}
							/>
							<span className='block mt-2 text-sm font-medium truncate'>
								{item.title}
							</span>
							{item.release_date && (
								<span className='block text-xs text-gray-400'>
									{moment(item.release_date).format(
										'D MMM YYYY'
									)}
								</span>
							)}
						</button>
					)
				})
			)}
			{isLoading && <Loader type='static' className='!w-24 flex-none' />}
		</div>
	)
}

export default HomePageSliderItemsList
