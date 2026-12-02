import { IMark, IMarkFromDB } from '../../../../interfaces'
import { push, ref, set } from 'firebase/database'
import { database } from '@/firebase/config'
import { invalidateMarksCache } from '@/firebase/handlers/markHandlers/getMarkForMovieOrTVShow'

// Saves a mark, replacing the user's previous mark for the same item
export const createNewMarkForMovieOrTVShow = async (
	markData: IMark,
	userId: string,
	previousMarkKey?: string
): Promise<IMarkFromDB> => {
	const marksPath = `users/${userId}/collection/marks/${markData.collectionType}`
	const markRef = previousMarkKey
		? ref(database, `${marksPath}/${previousMarkKey}`)
		: push(ref(database, marksPath))
	const data: IMark = {
		markedItemId: markData.markedItemId,
		markValue: markData.markValue,
		collectionType: markData.collectionType,
	}

	await set(markRef, data)
	invalidateMarksCache()

	return { key: markRef.key!, data }
}
