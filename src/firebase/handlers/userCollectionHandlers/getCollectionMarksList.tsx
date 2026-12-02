import { get, ref } from 'firebase/database'
import { UserCollections } from '@/constants/enum'
import { database } from '@/firebase/config'
import { IMark } from '../../../../interfaces'

const getMarks = async (
	userId: string,
	markedItemType: UserCollections.movie | UserCollections.tv
): Promise<IMark[]> => {
	const snapshot = await get(
		ref(database, `users/${userId}/collection/marks/${markedItemType}`)
	)
	const marks: IMark[] = []

	snapshot.forEach(childSnapshot => {
		marks.push(childSnapshot.val())
	})

	return marks
}

export const getCollectionMarksList = async (userId: string) => {
	const [movieMarks, tvMarks] = await Promise.all([
		getMarks(userId, UserCollections.movie),
		getMarks(userId, UserCollections.tv),
	])

	return [...movieMarks, ...tvMarks]
}
