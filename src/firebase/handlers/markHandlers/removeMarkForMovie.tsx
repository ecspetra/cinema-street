import { ref, remove } from 'firebase/database'
import { database } from '@/firebase/config'
import { UserCollections } from '@/constants/enum'

export const removeMarkForMovie = async (
	userId: string,
	markConfig: {
		markKey: string
		collectionType: UserCollections.movie | UserCollections.tv
	}
): Promise<boolean> => {
	const { markKey, collectionType } = markConfig
	const removedMarkPath = `users/${userId}/collection/marks/${collectionType}/${markKey}`
	const removedMarkRef = ref(database, removedMarkPath)

	await remove(removedMarkRef)
	return true
}
