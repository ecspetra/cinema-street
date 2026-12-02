import { ref, remove } from 'firebase/database'
import { database } from '@/firebase/config'
import { invalidateMarksCache } from '@/firebase/handlers/markHandlers/getMarkForMovieOrTVShow'
import { MediaCollectionType } from '@/constants/enum'

export const removeMarkForMovie = async (
	userId: string,
	markConfig: {
		markKey: string
		collectionType: MediaCollectionType
	}
) => {
	const { markKey, collectionType } = markConfig

	await remove(
		ref(
			database,
			`users/${userId}/collection/marks/${collectionType}/${markKey}`
		)
	)
	invalidateMarksCache()
}
