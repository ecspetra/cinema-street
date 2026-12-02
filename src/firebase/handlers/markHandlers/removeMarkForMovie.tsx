import { ref, remove } from 'firebase/database'
import { database } from '@/firebase/config'
import { invalidateMarksCache } from '@/firebase/handlers/markHandlers/getMarkForMovieOrTVShow'
import { UserCollections } from '@/constants/enum'

export const removeMarkForMovie = async (
	userId: string,
	markConfig: {
		markKey: string
		collectionType: UserCollections.movie | UserCollections.tv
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
