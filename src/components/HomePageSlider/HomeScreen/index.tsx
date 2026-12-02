import { FC } from 'react'
import Link from 'next/link'
import moment from 'moment'
import Screen from '@/components/Screen'
import ScreenFacts from '@/components/Screen/ScreenFacts'
import TrailerButton from '@/components/TrailerButton'
import CollectionButton from '@/app/components/UI/Button/CollectionButton'
import { useCollectionButton } from '@/hooks/useCollectionButton'
import { UserCollections } from '@/constants/enum'
import { ORIGINAL_IMAGE_SRC, SLIDER_IMAGE_SRC } from '@/constants/images'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import { ISelectedMovie } from '@/components/HomePageSlider/hooks/useHomePageSlider'

type PropsType = {
	movie: ISelectedMovie
}

const HomeScreen: FC<PropsType> = ({ movie }) => {
	const { info, cast, crew, backdrops, videoKey } = movie
	const { isLoadingCollection, isCollectionItem, onToggle } =
		useCollectionButton(info, UserCollections.movie)
	const backdropPath = info.backdrop_path || backdrops[0]?.file_path
	const runtime = info.runtime
		? `${Math.floor(info.runtime / 60)}h ${info.runtime % 60}min`
		: ''
	const crewNames = (job: string) =>
		crew
			.filter(person => person.job === job)
			.slice(0, 3)
			.map(person => person.name)
			.join(', ')
	const credits = [
		['Director', crewNames('Director')],
		['Screenplay', crewNames('Screenplay')],
		['Music', crewNames('Original Music Composer')],
	].filter(([, names]) => names)
	const stills = backdrops.slice(0, 4)

	const tabs = [
		{
			id: 'storyline',
			label: 'Storyline',
			content: (
				<>
					{info.tagline && (
						<p className='text-xl font-light mb-2'>
							{info.tagline}
						</p>
					)}
					<p className='max-w-[75ch] text-white/90'>
						{info.overview || 'No synopsis yet.'}
					</p>
				</>
			),
		},
		{
			id: 'cast',
			label: 'Cast and crew',
			content: (
				<>
					<ul className='flex flex-wrap gap-x-7 gap-y-3'>
						{cast.slice(0, 6).map(person => (
							<li key={person.id}>
								<Link
									href={`/person/${person.id}`}
									className='flex items-center gap-3 text-sm hover:text-coral-light duration-300'
								>
									<img
										src={
											person.profile_path
												? SLIDER_IMAGE_SRC.replace(
														'{imageSrc}',
														person.profile_path
												  )
												: defaultUserImage.src
										}
										alt=''
										className='w-10 h-10 rounded-full object-cover bg-gray-800'
									/>
									{person.name}
								</Link>
							</li>
						))}
					</ul>
					{!cast.length && (
						<p>The cast has not been announced yet.</p>
					)}
					<div className='flex flex-wrap gap-x-8 gap-y-1 mt-4 text-sm'>
						{credits.map(([role, names]) => (
							<p key={role}>
								{role}:{' '}
								<span className='text-gray-300'>{names}</span>
							</p>
						))}
					</div>
				</>
			),
		},
		{
			id: 'stills',
			label: 'Stills',
			content: stills.length ? (
				<div className='grid grid-cols-2 md:grid-cols-4 gap-2 max-w-[1200px]'>
					{stills.map(still => (
						<img
							key={still.file_path}
							src={SLIDER_IMAGE_SRC.replace(
								'{imageSrc}',
								still.file_path
							)}
							alt={`Still from ${info.title}`}
							loading='lazy'
							className='w-full aspect-video object-cover rounded'
						/>
					))}
				</div>
			) : (
				<p>No stills are available yet.</p>
			),
		},
	]

	return (
		<Screen
			backdropSrc={
				backdropPath
					? ORIGINAL_IMAGE_SRC.replace('{imageSrc}', backdropPath)
					: ''
			}
			title={info.title}
			facts={
				<ScreenFacts
					rating={info.vote_average}
					voteCount={info.vote_count}
					items={[
						runtime,
						info.genres
							?.slice(0, 3)
							.map(genre => genre.name)
							.join(' / '),
						info.release_date &&
							moment(info.release_date).format('D MMM YYYY'),
					]}
				/>
			}
			actions={
				<>
					{videoKey && <TrailerButton videoKey={videoKey} />}
					<CollectionButton
						className='!w-auto'
						isLoadingCollection={isLoadingCollection}
						isCollectionItem={isCollectionItem}
						onClick={onToggle}
					/>
					<Link
						href={`/movie/${info.id}`}
						className='min-h-[44px] flex items-center justify-center text-sm font-medium border border-white/40 rounded px-4 hover:border-white hover:bg-white/10 duration-300'
					>
						Film page
					</Link>
				</>
			}
			tabs={tabs}
		/>
	)
}

export default HomeScreen
