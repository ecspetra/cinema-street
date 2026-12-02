import { FC, useRef } from 'react'
import Image from 'next/image'
import classNames from 'classnames'
import Loader from '@/components/Loader'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'
import { formatDate } from '@/handlers/formatters'
import { URL_TO_FETCH_UPCOMING_MOVIE_LIST } from '@/constants/linksToFetch'
import { getTmdbImageUrl } from '@/constants/images'
import { IUpcomingMovieItem } from '../../../../interfaces'

type PropsType = {
	itemsList: IUpcomingMovieItem[]
	isMoreDataAvailable: boolean
	onSelectItem: (item: IUpcomingMovieItem) => void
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
			className='flex gap-2 overflow-x-auto snap-x pb-3 [scrollbar-width:thin] [scrollbar-color:#3a3a3a_transparent]'
		>
			{!items.length && (
				<span className='mt-4 mx-auto'>No results found</span>
			)}
			{items.map(item => {
				const isSelected = selectedItemId === item.id

				return (
					<button
						key={item.id}
						type='button'
						aria-pressed={isSelected}
						onClick={() => onSelectItem(item)}
						className='group flex-none snap-start w-[min(70vw,260px)] md:w-[clamp(200px,15vw,290px)] text-left focus-visible:outline-none'
					>
						<Image
							src={
								getTmdbImageUrl(item.backdrop_path, 'slider') ||
								defaultMovieImage.src
							}
							alt=''
							width={290}
							height={163}
							sizes='(min-width: 768px) 290px, 70vw'
							className={classNames(
								'w-full aspect-video object-cover rounded bg-gray-800 duration-300 outline-2 -outline-offset-2 group-focus-visible:outline group-focus-visible:outline-white group-focus-visible:opacity-100',
								isSelected
									? 'outline outline-coral'
									: 'opacity-60 group-hover:opacity-100'
							)}
						/>
						<span className='block mt-2 text-sm font-medium truncate'>
							{item.title}
						</span>
						{item.release_date && (
							<span className='block text-xs text-gray-400'>
								{formatDate(item.release_date)}
							</span>
						)}
					</button>
				)
			})}
			{isLoading && <Loader type='static' className='!w-24 flex-none' />}
		</div>
	)
}

export default HomePageSliderItemsList
