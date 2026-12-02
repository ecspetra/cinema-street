import { FC, useRef } from 'react'
import Link from 'next/link'
import moment from 'moment'
import { CSSTransition } from 'react-transition-group'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import defaultUserImage from '@/app/assets/images/default-user-image.svg'
import Image from '@/components/Images/Image'
import CollectionButton from '@/app/components/UI/Button/CollectionButton'
import MarkSmall from '@/components/Mark/MarkSmall'
import { useCollectionButton } from '@/hooks/useCollectionButton'
import { CARD_IMAGE_SRC } from '@/constants/images'
import { UserCollections } from '@/constants/enum'
import { IItemCard } from '../../../../interfaces'

type CardType = UserCollections.movie | UserCollections.tv | UserCollections.person

type PropsType = {
	item: IItemCard
	collectionType: CardType | UserCollections.basic
	isShowButton?: boolean
	// Cards on a collection page leave with a transition when removed
	isCollectionListItem?: boolean
	isShowRole?: boolean
}

const ItemCard: FC<PropsType> = ({
	item,
	collectionType,
	isShowButton = true,
	isCollectionListItem = false,
	isShowRole = false,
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
	// Multi search results carry their own type
	const cardType = ((media_type as CardType | undefined) ??
		collectionType) as CardType
	const cardRef = useRef<HTMLDivElement | null>(null)
	const { isMounted, isLoadingCollection, isCollectionItem, onToggle } =
		useCollectionButton(item, cardType)

	const isShowMark =
		cardType === UserCollections.movie || cardType === UserCollections.tv
	const coverPath = poster_path ?? profile_path
	const releaseDate = release_date || first_air_date
	const metaText = [
		releaseDate && moment(releaseDate).format('YYYY'),
		genres?.map(genre => genre.name).join(' / '),
	]
		.filter(Boolean)
		.join(' · ')

	const itemCard = (
		<div ref={cardRef} className='flex flex-col w-full min-w-0 mb-8'>
			<Link
				href={`/${cardType}/${id}`}
				className='group relative flex flex-col flex-1 min-h-0'
			>
				{isShowMark && (
					<MarkSmall
						markedItemId={id}
						collectionType={cardType}
						className='absolute right-2 top-2'
					/>
				)}
				<Image
					alt=''
					className='card-poster mb-3 ring-coral group-hover:ring-2 duration-300'
					src={
						coverPath ? CARD_IMAGE_SRC.replace('{imageSrc}', coverPath) : ''
					}
					defaultImage={
						cardType === UserCollections.person
							? defaultUserImage
							: defaultMovieImage
					}
				/>
				<h3 className='break-words text-sm sm:text-[0.9375rem] font-medium leading-snug group-hover:text-coral-light duration-300'>
					{title ?? name}
				</h3>
				{metaText && (
					<p className='mt-1 text-xs text-gray-400 line-clamp-2' title={metaText}>
						{metaText}
					</p>
				)}
				{isShowRole && (character || job) && (
					<p className='mt-1 text-xs sm:text-sm text-gray-300 line-clamp-2'>
						{character || job}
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
			timeout={500}
			classNames='collection-card'
			nodeRef={cardRef}
			unmountOnExit
		>
			{itemCard}
		</CSSTransition>
	)
}

export default ItemCard
