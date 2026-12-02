import { FC, useRef } from 'react'
import Link from 'next/link'
import classNames from 'classnames'
import { CSSTransition } from 'react-transition-group'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import Image from '@/components/Images/Image'
import CollectionButton from '@/app/components/UI/Button/CollectionButton'
import MarkSmall from '@/components/Mark/MarkSmall'
import { useCollectionButton } from '@/hooks/useCollectionButton'
import { formatGenres, formatYear } from '@/handlers/formatters'
import { getTmdbImageUrl } from '@/constants/images'
import { getItemLink } from '@/constants/paths'
import { CARD_EXIT_TRANSITION, FADE_MS } from '@/constants/transitions'
import {
	ItemCollectionType,
	SearchCollectionType,
	UserCollections,
} from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

export type ItemCardOptions = {
	isShowButton?: boolean
	isCollectionListItem?: boolean
	isShowRole?: boolean
}

type PropsType = ItemCardOptions & {
	item: IItemCard
	collectionType: SearchCollectionType
	isFeatured?: boolean
}

const ItemCard: FC<PropsType> = ({
	item,
	collectionType,
	isShowButton = true,
	isCollectionListItem = false,
	isShowRole = false,
	isFeatured = false,
}) => {
	const {
		id,
		media_type,
		genres,
		poster_path,
		profile_path,
		first_air_date,
		release_date,
		title,
		name,
		job,
		character,
	} = item
	const cardType = ((media_type as ItemCollectionType | undefined) ??
		collectionType) as ItemCollectionType
	const cardRef = useRef<HTMLDivElement | null>(null)
	const { isMounted, isLoadingCollection, isCollectionItem, onToggle } =
		useCollectionButton(item, cardType)
	const isPerson = cardType === UserCollections.person
	const isMedia =
		cardType === UserCollections.movie || cardType === UserCollections.tv
	const role = character || job
	const metaText = [
		formatYear(release_date || first_air_date),
		formatGenres(genres),
	]
		.filter(Boolean)
		.join(' · ')

	const itemCard = (
		<div
			ref={cardRef}
			className={classNames(
				'flex flex-col w-full min-w-0 mb-8',
				isFeatured && 'col-span-2 row-span-2'
			)}
		>
			<Link
				href={getItemLink(cardType, id)}
				className='group relative flex flex-col flex-1 min-h-0'
			>
				{isMedia && (
					<MarkSmall
						markedItemId={id}
						collectionType={cardType}
						className='absolute right-2 top-2'
					/>
				)}
				<Image
					alt=''
					className={classNames(
						'mb-3 ring-coral group-hover:ring-2 duration-300',
						isFeatured && 'flex-auto !aspect-auto min-h-0'
					)}
					src={getTmdbImageUrl(poster_path ?? profile_path, 'card')}
					defaultImage={
						isPerson ? defaultUserImage : defaultMovieImage
					}
				/>
				<h3 className='break-words text-sm sm:text-[0.9375rem] font-medium leading-snug group-hover:text-coral-light duration-300'>
					{title ?? name}
				</h3>
				{metaText && (
					<p
						className='mt-1 text-xs text-gray-400 line-clamp-2'
						title={metaText}
					>
						{metaText}
					</p>
				)}
				{isShowRole && role && (
					<p className='mt-1 text-xs sm:text-sm text-gray-300 line-clamp-2'>
						{role}
					</p>
				)}
			</Link>
			{isShowButton && (
				<CollectionButton
					className='mt-3 !w-full !min-h-[40px] !px-2 !py-2 !text-xs'
					isLoadingCollection={isLoadingCollection}
					isCollectionItem={isCollectionItem}
					onClick={onToggle}
				/>
			)}
		</div>
	)

	if (!isCollectionListItem) return itemCard

	return (
		<CSSTransition
			in={isMounted}
			timeout={FADE_MS}
			classNames={CARD_EXIT_TRANSITION}
			nodeRef={cardRef}
			unmountOnExit
		>
			{itemCard}
		</CSSTransition>
	)
}

export default ItemCard
