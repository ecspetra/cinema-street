import { IVideoData } from '../../interfaces'

export const getTrailerKey = (videos: IVideoData[] = []) =>
	videos.find(
		item =>
			(item.type === 'Teaser' || item.type === 'Trailer') &&
			item.site === 'YouTube'
	)?.key ?? ''
