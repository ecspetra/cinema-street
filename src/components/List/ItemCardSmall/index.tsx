import { FC, useEffect, useState } from 'react'
import Link from 'next/link'
import classNames from 'classnames'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import Image from '@/components/Images/Image'
import { getCover } from '@/handlers/getCover'
import { UserCollections } from '@/constants/enum'
import { CARD_IMAGE_SRC } from '@/constants/images'

type PropsType = {
	itemId: number
	collectionType:
		| UserCollections.movie
		| UserCollections.tv
		| UserCollections.person
	mark?: number
	isLink?: boolean
	className?: string
}

// Poster for an item known only by its id, such as a rated or reviewed movie
const ItemCardSmall: FC<PropsType> = ({
	itemId,
	collectionType,
	mark,
	isLink = false,
	className,
}) => {
	const [coverPath, setCoverPath] = useState<string>('')

	useEffect(() => {
		let isCurrent = true

		getCover(itemId, collectionType)
			.then(path => isCurrent && setCoverPath(path))
			.catch(() => isCurrent && setCoverPath(''))

		return () => {
			isCurrent = false
		}
	}, [itemId, collectionType])

	const card = (
		<>
			<Image
				alt=''
				className='mb-3'
				src={coverPath ? CARD_IMAGE_SRC.replace('{imageSrc}', coverPath) : ''}
				defaultImage={
					collectionType === UserCollections.person
						? defaultUserImage
						: defaultMovieImage
				}
			/>
			{mark !== undefined && (
				<span className='flex justify-center items-center'>
					<FontAwesomeIcon icon={faStar} className='text-rose-500' />
					<span className='ml-1 font-semibold'>{mark}</span>
				</span>
			)}
		</>
	)

	return (
		<span className={classNames('block flex-none', className)}>
			{isLink ? (
				<Link href={`/${collectionType}/${itemId}`} className='block'>
					{card}
				</Link>
			) : (
				card
			)}
		</span>
	)
}

export default ItemCardSmall
