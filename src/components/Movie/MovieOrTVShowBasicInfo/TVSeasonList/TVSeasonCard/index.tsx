import { FC } from 'react'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Title from '@/app/components/UI/Title/Title'
import Image from '@/components/Images/Image'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import { formatDate } from '@/handlers/formatters'
import { getTmdbImageUrl } from '@/constants/images'
import { ITVSeasonCard } from '../../../../../../interfaces'

type PropsType = {
	season: ITVSeasonCard
}

const TVSeasonCard: FC<PropsType> = ({ season }) => {
	const {
		name,
		air_date,
		poster_path,
		vote_average,
		episode_count,
		overview,
	} = season

	return (
		<article className='flex items-start gap-4'>
			<Image
				className='!w-20 sm:!w-24 flex-none'
				src={getTmdbImageUrl(poster_path, 'card')}
				defaultImage={defaultMovieImage}
				alt={`Poster of ${name}`}
			/>
			<div className='min-w-0'>
				<Title variant='h3'>{name}</Title>
				<div className='mb-3 flex flex-col text-sm'>
					{air_date && (
						<span>
							Air date: {formatDate(air_date, 'Do MMM YYYY')}
						</span>
					)}
					<span>Number of episodes: {episode_count}</span>
					{vote_average > 0 && (
						<span className='flex items-center'>
							<span className='mr-2'>Rating:</span>
							<FontAwesomeIcon icon={faStar} />
							<span className='ml-1 font-semibold'>
								{vote_average.toFixed(1)}
							</span>
						</span>
					)}
				</div>
				{overview && (
					<p className='text-sm sm:text-base text-gray-400'>
						{overview}
					</p>
				)}
			</div>
		</article>
	)
}

export default TVSeasonCard
