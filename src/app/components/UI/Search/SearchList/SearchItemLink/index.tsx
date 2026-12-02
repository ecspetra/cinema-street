import { FC } from 'react'
import Link from 'next/link'
import moment from 'moment'
import { IItemCard } from '../../../../../../../interfaces'
import { UserCollections } from '@/constants/enum'
import { CARD_IMAGE_SRC } from '@/constants/images'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'

type PropsType = {
	item: IItemCard
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
	onClick?: () => void
}

const SearchItemLink: FC<PropsType> = ({ item, collectionType, onClick }) => {
	const { id, title, name, release_date, first_air_date, media_type } = item
	// Multi search returns movies, TV shows and persons together
	const itemType = (media_type as typeof collectionType) || collectionType
	const imagePath = item.poster_path ?? item.profile_path
	const date = release_date || first_air_date
	const defaultImage =
		itemType === UserCollections.person ? defaultUserImage : defaultMovieImage

	return (
		<Link
			href={`/${itemType}/${id}`}
			onClick={onClick}
			className='popup__option !gap-4 !p-2'
		>
			<img
				src={
					imagePath
						? CARD_IMAGE_SRC.replace('{imageSrc}', imagePath)
						: defaultImage.src
				}
				alt=''
				loading='lazy'
				className='w-12 h-[72px] md:w-16 md:h-24 flex-none object-cover rounded bg-gray-800'
			/>
			<span className='flex flex-col min-w-0'>
				<span className='font-semibold break-words'>{title ?? name}</span>
				{date && (
					<span className='text-xs font-light'>
						{moment(date).format('YYYY')}
					</span>
				)}
			</span>
		</Link>
	)
}

export default SearchItemLink
