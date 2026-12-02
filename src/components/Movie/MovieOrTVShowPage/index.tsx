import { FC } from 'react'
import ErrorScreen from '@/app/components/UI/Error/ErrorScreen'
import ItemsListWrap from '@/components/List/ItemsListWrap'
import MovieOrTVShowBasicInfo from '@/components/Movie/MovieOrTVShowBasicInfo'
import MovieOrTVShowPersonList from '@/components/Person/PersonList/MovieOrTVShowPersonList'
import { getUrlToFetchSimilarItems } from '@/handlers/getMovieOrTvShowPageData'
import { getTrailerKey } from '@/handlers/getTrailerKey'
import { UserCollections, MediaCollectionType } from '@/constants/enum'
import { IMovieOrTVShowData } from '../../../../interfaces'

type PropsType = {
	data: IMovieOrTVShowData | null
	collectionType: MediaCollectionType
}

const MovieOrTVShowPage: FC<PropsType> = ({ data, collectionType }) => {
	if (!data) return <ErrorScreen />

	const { basicInfo, credits, images, video, reviewsFromAPIAndStorage } = data
	const itemId = String(basicInfo.id)

	return (
		<div key={itemId} className='contents'>
			<MovieOrTVShowBasicInfo
				basicInfo={basicInfo}
				images={images}
				reviews={reviewsFromAPIAndStorage}
				videoKey={getTrailerKey(video)}
				collectionType={collectionType}
			/>
			<MovieOrTVShowPersonList itemsList={credits.cast} title='Cast' />
			<MovieOrTVShowPersonList itemsList={credits.crew} title='Crew' />
			<ItemsListWrap
				itemsList={data.similarItemsList.items}
				collectionType={collectionType}
				isMoreDataAvailable={data.similarItemsList.isMoreDataAvailable}
				urlToFetchItems={getUrlToFetchSimilarItems(
					itemId,
					collectionType
				)}
				title={
					collectionType === UserCollections.tv
						? 'Similar TV shows'
						: 'Similar movies'
				}
			/>
		</div>
	)
}

export default MovieOrTVShowPage
