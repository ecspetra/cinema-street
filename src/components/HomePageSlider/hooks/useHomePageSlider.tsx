import { useEffect, useState } from 'react'
import { fetchItemData } from '@/handlers/fetchItemData'
import { getTrailerKey } from '@/handlers/getTrailerKey'
import { UserCollections } from '@/constants/enum'
import {
	IFetchedResult,
	IMovieOrTVShowBasicInfo,
	IUpcomingMovieItem,
} from '../../../../interfaces'

export interface ISelectedMovie {
	info: IMovieOrTVShowBasicInfo & { runtime?: number }
	cast: { id: number; name: string; profile_path: string | null }[]
	crew: { id: number; name: string; job: string }[]
	backdrops: { file_path: string }[]
	videoKey: string
}

const useHomePageSlider = (itemsList: IFetchedResult<IUpcomingMovieItem>) => {
	const [selectedItem, setSelectedItem] = useState<
		IUpcomingMovieItem | undefined
	>(itemsList.items[0])
	const [movie, setMovie] = useState<ISelectedMovie | null>(null)
	const [isFailed, setIsFailed] = useState<boolean>(false)
	const selectedId = selectedItem?.id

	useEffect(() => {
		if (selectedId === undefined) return

		let isCurrent = true
		const fetchPart = (query = '') =>
			fetchItemData(UserCollections.movie, selectedId, query)

		setMovie(null)
		setIsFailed(false)

		Promise.all([
			fetchPart(),
			fetchPart('/credits'),
			fetchPart('/images'),
			fetchPart('/videos'),
		])
			.then(([info, credits, images, videos]) => {
				if (!isCurrent) return

				setMovie({
					info,
					cast: credits.cast ?? [],
					crew: credits.crew ?? [],
					backdrops: images.backdrops ?? [],
					videoKey: getTrailerKey(videos.results),
				})
			})
			.catch(() => {
				if (isCurrent) setIsFailed(true)
			})

		return () => {
			isCurrent = false
		}
	}, [selectedId])

	return { movie, isFailed, selectedItem, setSelectedItem }
}

export default useHomePageSlider
