import { FC } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ButtonLink from '@/app/components/UI/Button/ButtonLink'
import ItemCollectionButton from '@/app/components/UI/Button/ItemCollectionButton'
import Screen from '@/components/Screen'
import ScreenFacts from '@/components/Screen/ScreenFacts'
import TrailerButton from '@/components/TrailerButton'
import { ISelectedMovie } from '@/components/HomePageSlider/hooks/useHomePageSlider'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import {
	formatDate,
	formatGenres,
	formatRuntime,
	joinNames,
} from '@/handlers/formatters'
import { UserCollections } from '@/constants/enum'
import { getTmdbImageUrl } from '@/constants/images'
import { getItemLink } from '@/constants/paths'

const CREDIT_JOBS = [
	{ role: 'Director', job: 'Director' },
	{ role: 'Screenplay', job: 'Screenplay' },
	{ role: 'Music', job: 'Original Music Composer' },
]

type PropsType = {
	movie: ISelectedMovie
}

const HomeScreen: FC<PropsType> = ({ movie }) => {
	const { info, cast, crew, backdrops, videoKey } = movie
	const credits = CREDIT_JOBS.map(({ role, job }) => ({
		role,
		names: joinNames(
			crew.filter(person => person.job === job),
			', ',
			3
		),
	})).filter(credit => credit.names)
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
					{cast.length ? (
						<ul className='grid grid-cols-2 sm:flex sm:flex-wrap gap-x-7 gap-y-3'>
							{cast.slice(0, 6).map(person => (
								<li key={person.id} className='min-w-0'>
									<Link
										href={getItemLink(
											UserCollections.person,
											person.id
										)}
										className='flex items-center gap-3 text-sm hover:text-coral-light duration-300'
									>
										<Image
											src={
												getTmdbImageUrl(
													person.profile_path,
													'slider'
												) || defaultUserImage.src
											}
											alt=''
											width={40}
											height={40}
											className='w-10 h-10 flex-none rounded-full object-cover bg-gray-800'
										/>
										<span className='truncate'>
											{person.name}
										</span>
									</Link>
								</li>
							))}
						</ul>
					) : (
						<p>The cast has not been announced yet.</p>
					)}
					<div className='flex flex-wrap gap-x-8 gap-y-1 mt-4 text-sm'>
						{credits.map(({ role, names }) => (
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
						<Image
							key={still.file_path}
							src={getTmdbImageUrl(still.file_path, 'slider')}
							alt={`Still from ${info.title}`}
							width={500}
							height={281}
							sizes='(min-width: 768px) 25vw, 50vw'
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
			backdropSrc={getTmdbImageUrl(
				info.backdrop_path || backdrops[0]?.file_path,
				'original'
			)}
			title={info.title}
			facts={
				<ScreenFacts
					rating={info.vote_average}
					voteCount={info.vote_count}
					items={[
						formatRuntime(info.runtime),
						formatGenres(info.genres, 3),
						formatDate(info.release_date),
					]}
				/>
			}
			actions={
				<>
					{videoKey && <TrailerButton videoKey={videoKey} />}
					<ItemCollectionButton
						item={info}
						collectionType={UserCollections.movie}
					/>
					<ButtonLink
						href={getItemLink(UserCollections.movie, info.id)}
						className='md:!w-auto'
					>
						Film page
					</ButtonLink>
				</>
			}
			tabs={tabs}
		/>
	)
}

export default HomeScreen
