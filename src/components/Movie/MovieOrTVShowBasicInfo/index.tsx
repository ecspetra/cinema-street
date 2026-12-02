import { FC } from 'react'
import moment from 'moment'
import {
	faBolt,
	faCalendarCheck,
	faFlag,
} from '@fortawesome/free-solid-svg-icons'
import CollectionButton from '@/app/components/UI/Button/CollectionButton'
import defaultMovieImage from '@/app/assets/images/default-movie-image.svg'
import ImagesList from '@/components/Images/ImagesList'
import Mark from '@/components/Mark'
import ReviewList from '@/components/Review/ReviewList'
import NewReviewForm from '@/components/Review/Form/NewReviewForm'
import TVSeasonsList from '@/components/Movie/MovieOrTVShowBasicInfo/TVSeasonList'
import TagList from '@/components/Tag/TagList'
import DetailsList, {
	formatDetailsDate,
	formatDetailsNames,
	IDetailsItem,
} from '@/components/Details/DetailsList'
import Screen from '@/components/Screen'
import ScreenFacts from '@/components/Screen/ScreenFacts'
import TrailerButton from '@/components/TrailerButton'
import { useCollectionButton } from '@/hooks/useCollectionButton'
import { UserCollections } from '@/constants/enum'
import { CARD_IMAGE_SRC, ORIGINAL_IMAGE_SRC } from '@/constants/images'
import {
	IBackdrop,
	IMovieOrTVShowBasicInfo,
	IReviewItemCard,
} from '../../../../interfaces'

type PropsType = {
	basicInfo: IMovieOrTVShowBasicInfo
	images: IBackdrop[]
	reviews: IReviewItemCard[]
	videoKey: string
	collectionType: UserCollections.movie | UserCollections.tv
}

const MovieOrTVShowBasicInfo: FC<PropsType> = ({
	basicInfo,
	images,
	reviews,
	videoKey,
	collectionType,
}) => {
	const {
		title,
		name,
		id,
		genres,
		overview,
		production_companies,
		tagline,
		backdrop_path,
		poster_path,
		production_countries,
		release_date,
		first_air_date,
		vote_count,
		vote_average,
		seasons,
	} = basicInfo
	const { isLoadingCollection, isCollectionItem, onToggle } =
		useCollectionButton(basicInfo, collectionType)
	const isTVShowItem = collectionType === UserCollections.tv
	const itemTitle = title ?? name
	const releaseDate = isTVShowItem ? first_air_date : release_date
	const backdropPath = backdrop_path || images[0]?.file_path

	const details: IDetailsItem[] = [
		{
			icon: faCalendarCheck,
			title: isTVShowItem ? 'First air date:' : 'Release date:',
			text: formatDetailsDate(releaseDate),
		},
		{
			icon: faFlag,
			title: 'Production countries:',
			text: formatDetailsNames(production_countries),
		},
		{
			icon: faBolt,
			title: 'Production companies:',
			text: formatDetailsNames(production_companies),
		},
	]

	const tabs = [
		{
			id: 'storyline',
			label: 'Storyline',
			content: (
				<>
					{tagline && <p className='text-xl font-light mb-2'>{tagline}</p>}
					<p className='max-w-[75ch] mb-5 text-white/90'>
						{overview || 'No synopsis yet.'}
					</p>
					<Mark markedItemId={id} collectionType={collectionType} />
				</>
			),
		},
		{
			id: 'details',
			label: 'Details',
			content: (
				<>
					<TagList tags={genres} className='mb-4' />
					<DetailsList itemsList={details} className='!mb-0' />
				</>
			),
		},
	]

	return (
		<>
			<Screen
				backdropSrc={
					backdropPath
						? ORIGINAL_IMAGE_SRC.replace('{imageSrc}', backdropPath)
						: ''
				}
				title={itemTitle}
				posterSrc={
					poster_path
						? CARD_IMAGE_SRC.replace('{imageSrc}', poster_path)
						: defaultMovieImage.src
				}
				posterAlt={`Poster of ${itemTitle}`}
				facts={
					<ScreenFacts
						rating={vote_average}
						voteCount={vote_count}
						items={[
							genres
								?.slice(0, 3)
								.map(genre => genre.name)
								.join(' / '),
							releaseDate && moment(releaseDate).format('D MMM YYYY'),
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
					</>
				}
				tabs={tabs}
			/>
			{isTVShowItem && <TVSeasonsList seasonsList={seasons ?? []} />}
			<ImagesList images={images} />
			<div className='max-w-4xl w-full mb-16 mx-auto'>
				<ReviewList
					reviewedItemId={id}
					collectionType={collectionType}
					reviews={reviews}
				/>
				<NewReviewForm
					key={id}
					reviewedItemId={id}
					reviewedItemCollectionType={collectionType}
				/>
			</div>
		</>
	)
}

export default MovieOrTVShowBasicInfo
