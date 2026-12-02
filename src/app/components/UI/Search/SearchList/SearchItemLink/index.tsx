import { FC } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import { getPopupOptionClassName } from '@/app/components/UI/Popup/popupClassNames'
import { formatYear } from '@/handlers/formatters'
import { UserCollections, ItemCollectionType } from '@/constants/enum'
import { getTmdbImageUrl } from '@/constants/images'
import { getItemLink } from '@/constants/paths'
import { IItemCard } from '../../../../../../../interfaces'

type PropsType = {
	item: IItemCard
	collectionType: ItemCollectionType
	onClick?: () => void
}

const SearchItemLink: FC<PropsType> = ({ item, collectionType, onClick }) => {
	const { id, title, name, release_date, first_air_date, media_type } = item
	const itemType = (media_type as typeof collectionType) || collectionType
	const defaultImage =
		itemType === UserCollections.person
			? defaultUserImage
			: defaultMovieImage
	const year = formatYear(release_date || first_air_date)

	return (
		<Link
			href={getItemLink(itemType, id)}
			onClick={onClick}
			className={getPopupOptionClassName({ className: '!gap-4 !p-2' })}
		>
			<Image
				src={
					getTmdbImageUrl(
						item.poster_path ?? item.profile_path,
						'card'
					) || defaultImage.src
				}
				alt=''
				width={64}
				height={96}
				className='w-12 h-[72px] md:w-16 md:h-24 flex-none object-cover rounded bg-gray-800'
			/>
			<span className='flex flex-col min-w-0'>
				<span className='font-semibold break-words'>
					{title ?? name}
				</span>
				{year && <span className='text-xs font-light'>{year}</span>}
			</span>
		</Link>
	)
}

export default SearchItemLink
