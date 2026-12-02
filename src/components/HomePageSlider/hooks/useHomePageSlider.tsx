import { useEffect, useState } from 'react'
import {
	IFetchedResult,
	IMovieOrTVShowBasicInfo,
	IUpcomingMovieItem,
	IVideoData,
} from '../../../../interfaces'
import { fetchItemData } from '@/handlers/fetchItemData'
import { UserCollections } from '@/constants/enum'

export interface ISelectedMovie {
	info: IMovieOrTVShowBasicInfo & { runtime?: number; backdrop_path?: string }
	cast: { id: number; name: string; profile_path: string | null }[]
	crew: { id: number; name: string; job: string }[]
	backdrops: { file_path: string }[]
	videoKey: string
}

const useHomePageSlider = (itemsList: IFetchedResult<IUpcomingMovieItem>) => {
	const [selectedItem, setSelectedItem] = useState<IUpcomingMovieItem>(
		itemsList.items[0]
	)
	const [movie, setMovie] = useState<ISelectedMovie | null>(null)
	const [isFailed, setIsFailed] = useState<boolean>(false)

	useEffect(() => {
		if (!selectedItem) return

		// Ignore responses for a movie that is no longer selected
		let isCurrent = true
		const fetchPart = (query: string) =>
			fetchItemData(UserCollections.movie, selectedItem.id, query)

		setMovie(null)
		setIsFailed(false)

		Promise.all([
			fetchPart(''),
			fetchPart('/credits'),
			fetchPart('/images'),
			fetchPart('/videos'),
		])
			.then(([info, credits, images, videos]) => {
				if (!isCurrent) return

				const trailer = (videos.results ?? []).find(
					(item: IVideoData) =>
						(item.type === 'Teaser' || item.type === 'Trailer') &&
						item.site === 'YouTube'
				)

				setMovie({
					info,
					cast: credits.cast ?? [],
					crew: credits.crew ?? [],
					backdrops: images.backdrops ?? [],
					videoKey: trailer?.key ?? '',
				})
			})
			.catch(() => {
				if (isCurrent) setIsFailed(true)
			})

		return () => {
			isCurrent = false
		}
	}, [selectedItem])

	return { movie, isFailed, selectedItem, setSelectedItem }
}

export default useHomePageSlider
